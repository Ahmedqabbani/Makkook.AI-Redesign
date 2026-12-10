import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRoute, validateAssessmentForm, validateWebinarForm } from './navigationAndForms';

test('parseRoute resolves all top-level and dynamic Makkook routes', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/about-us'), { page: 'about' });
  assert.deepEqual(parseRoute('/dios/'), { page: 'dios' });
  assert.deepEqual(parseRoute('/suites'), { page: 'suites' });
  assert.deepEqual(parseRoute('/suites/manufacturing'), {
    page: 'suites',
    suiteSlug: 'manufacturing',
  });
  assert.deepEqual(parseRoute('/cases/predicting-delays-before-they-disrupt-operations'), {
    page: 'cases',
    caseSlug: 'predicting-delays-before-they-disrupt-operations',
  });
  assert.deepEqual(parseRoute('/resources'), { page: 'resources' });
  assert.deepEqual(parseRoute('/events/webinar'), { page: 'webinar' });
});

test('parseRoute falls back gracefully for unknown paths or unknown suites', () => {
  assert.deepEqual(parseRoute('/suites/unknown-suite'), { page: 'suites' });
  assert.deepEqual(parseRoute('/contact-us'), { page: 'home' });
  assert.deepEqual(parseRoute('/nonexistent-page'), { page: 'home' });
});

test('validateAssessmentForm enforces required executive fields without excess friction', () => {
  const invalid = validateAssessmentForm({
    fullName: '',
    email: 'bad-email',
    company: 'X',
    suite: 'retail',
    bottleneck: '',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.company);

  const valid = validateAssessmentForm({
    fullName: 'Hossam Farid',
    email: 'hossam@alnasr-fmcg.com',
    company: 'Al Nasr FMCG',
    suite: 'supply-chain',
    bottleneck: '',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateWebinarForm validates executive registration', () => {
  const valid = validateWebinarForm({
    fullName: 'Mona Zaki',
    email: 'mona@cairologistics.com',
    company: 'Cairo Logistics',
  });
  assert.equal(valid.valid, true);
});
