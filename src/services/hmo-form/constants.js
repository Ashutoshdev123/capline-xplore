export const HMO_FORM_API_ROUTES = {
  GET_HMO_INSURANCE_DATA: '/insurance-lookup/hmo-insurance',
  GET_PCS_BY_INSURANCE_ID: '/insurance-lookup/hmo-pcs/hmo-insurance/:id',
  SAVE_HMO_FORM: '/hmo-ivf',
  GET_HMO_FORM: 'hmo-ivf/ivf-id/:id',
  GET_HMO_FORM_BY_PT_ID: 'hmo-ivf/ivf-by-ptid',
  RUN_RULE_ENGINE_BY_IVF_ID: 'hmo-ivf/rule-by-ivf/:id',
  RUN_RULE_ENGINE_BY_PT_ID: 'hmo-ivf/rule-by-ptid',
  GET_PROVIDER_FROM_SHEET: 'hmo-ivf/get-provider-from-sheet',
  DOWNLOAD_PDF: 'hmo-ivf/download/:id',
};
