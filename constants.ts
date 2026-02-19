
export const SUPPORTED_UNITS = ['SWG01', 'SWG02', 'SWG03'];

export const REGEX_PATTERNS = {
  TIME: /TIME:\s([\d\-: ]+)/,
  P: /P=\s*([\-0-9.]+)MW/,
  Q: /Q=\s*([\-0-9.]+)Mvar/,
  SOC: /SOC=\s*([0-9.]+)%/
};

export const EXPORT_COLUMNS = [
  'Datetime',
  'SWG01 P(MW)',
  'SWG01 Q(MVAR)',
  'SWG01 SOC(%)',
  'SWG02 P(MW)',
  'SWG02 Q(MVAR)',
  'SWG02 SOC(%)',
  'SWG03 P(MW)',
  'SWG03 Q(MVAR)',
  'SWG03 SOC(%)'
];
