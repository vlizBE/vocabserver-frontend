import Model, { attr, belongsTo, hasMany } from '@ember-data/model';

export default class Dataset extends Model {
  @attr('string') uri;

  @attr('string') title;
  @attr('string') downloadPage;
  @attr('string') modified;
  @attr('string') format;
  @attr('number') maxRequests;

  @hasMany('file', { async: true }) dataDumps;
  @belongsTo('dataset-type', { async: true }) type;

  @attr('string') property;
  @attr('string') class;
  @attr('string') entities;

  @hasMany('dataset', { inverse: null, async: true }) classes;
  @hasMany('dataset', { inverse: null }, { async: true }) properties;

  @hasMany('filter-count-input', {inverse: 'dataset'}, { async: true }) filterCountInputs;
  @hasMany('filter-count-output', {inverse: 'dataset'}, { async: true }) filterCountOutputs;

  @belongsTo('vocabulary', { async: true }) vocabulary;
}
