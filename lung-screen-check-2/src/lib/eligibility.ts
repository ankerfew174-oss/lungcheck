export type AgeGroup = 'under50' | '50-77' | '78-80' | 'over80';
export type SmokingStatus = 'current' | 'former';
export type QuitDuration = 'lte15' | 'gt15';

export interface CalculatorInput {
  ageGroup: AgeGroup;
  packsPerDay: number;
  yearsSmoked: number;
  smokingStatus: SmokingStatus;
  quitDuration: QuitDuration;
}

export interface EligibilityResult {
  packYears: number;
  uspstfEligible: boolean;
  medicareEligible: boolean;
  acsEligible: boolean;
  acsOnly: boolean;
  matchedGuidelines: ('USPSTF' | 'Medicare' | 'ACS')[];
  outcomeBucket: 'uspstf_medicare' | 'uspstf_only' | 'acs_only' | 'not_eligible';
}

export function evaluateEligibility(input: CalculatorInput): EligibilityResult {
  const safePacks = Number.isFinite(input.packsPerDay) && input.packsPerDay > 0 ? input.packsPerDay : 0;
  const safeYears = Number.isFinite(input.yearsSmoked) && input.yearsSmoked > 0 ? input.yearsSmoked : 0;
  const packYears = Math.round(safePacks * safeYears * 10) / 10;

  const isAge50To80 = input.ageGroup === '50-77' || input.ageGroup === '78-80';
  const isAge50To77 = input.ageGroup === '50-77';
  const meetsPackYears = packYears >= 20;
  const meetsQuitWindow = input.smokingStatus === 'current' || input.quitDuration === 'lte15';

  // USPSTF (2021): 50-80 years, 20+ pack-years, current smoker or quit <=15 years
  const uspstfEligible = isAge50To80 && meetsPackYears && meetsQuitWindow;
  // Medicare Part B: strictly 50-77 years, 20+ pack-years, current smoker or quit <=15 years
  const medicareEligible = isAge50To77 && meetsPackYears && meetsQuitWindow;
  // ACS (2023): 50-80 years, 20+ pack-years, NO 15-year quit-time restriction
  const acsEligible = isAge50To80 && meetsPackYears;
  const acsOnly = acsEligible && !uspstfEligible && !medicareEligible;

  const matchedGuidelines: ('USPSTF' | 'Medicare' | 'ACS')[] = [];
  if (uspstfEligible) matchedGuidelines.push('USPSTF');
  if (medicareEligible) matchedGuidelines.push('Medicare');
  if (acsEligible) matchedGuidelines.push('ACS');

  let outcomeBucket: EligibilityResult['outcomeBucket'] = 'not_eligible';
  if (uspstfEligible && medicareEligible) {
    outcomeBucket = 'uspstf_medicare';
  } else if (uspstfEligible) {
    outcomeBucket = 'uspstf_only';
  } else if (acsOnly) {
    outcomeBucket = 'acs_only';
  }

  return {
    packYears,
    uspstfEligible,
    medicareEligible,
    acsEligible,
    acsOnly,
    matchedGuidelines,
    outcomeBucket,
  };
}
