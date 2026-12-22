import Tools from './tools.js';
import Form from './components/form.js';
import Personio from './personio.js';

class JobListings {
  jobDataUrl = '/assets/data/jobs/';

  constructor(options) {
    this.options = options;
    this.api = new Personio(this.options);

    this.jobDataUrl = Tools.getSiteAssetPath(this.jobDataUrl);
  }

  setLang(lang) {
    this.api.setLang(lang);
  }

  setFilter(filter) {
    this.api.setFilter(filter);
  }

  getAll() {
    return this.api.getAll();
  }

  getOpening(jobId) {
    return this.api.getOpening(jobId);
  }

  getUrl(type, params, action) {
    return this.api.getUrl(type, params, action);
  }

  fetch(url, options) {
    return this.api.fetch(url, options);
  }

  getLangFromEntry(entry) {
    return entry.lang || null;
  }

  getJobId(hash = window.location.hash) {
    let jobId = '';

    if (hash) {
      if (hash.indexOf('-') !== -1) {
        const splitHash = hash.split('-');

        jobId = splitHash[splitHash.length - 1];
      } else {
        jobId = hash.substring(1);
      }
    }

    // Als Job-Id kommt aus dem Hash nur eine Zahl in Frage. Ein Anker wie #tab1 oder
    // #text-image landet sonst ueber parseInt als NaN in job_position_id, und Personio
    // beantwortet die Bewerbung mit 400.
    if (!/^\d+$/.test(jobId)) jobId = '';

    return jobId || this.options.jobId || '';
  }

  getOrderedList(list) {
    const orderedList = list.filter((entry) => entry.order !== undefined).sort((a, b) => b.order - a.order);
    const unorderedList = list.filter((entry) => entry.order === undefined);

    return [...orderedList, ...unorderedList];
  }

  getFormData(form) {
    const formData = Form.getFormData(form);
    const payload = this.api.getFormPayload(formData, Form);

    return payload;
  }

  applyFileData(fileData, data, fields) {
    return this.api.applyFileData(fileData, data, fields);
  }

  handleApply(fields) {
    return this.api.handleApply(fields);
  }
}

export default JobListings;
