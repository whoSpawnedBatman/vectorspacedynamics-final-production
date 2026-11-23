import test from 'node:test';
import assert from 'node:assert/strict';
import { CASE_STUDIES } from './vsd-data';
import {
  filterProjectsByDiscipline,
  getDisciplineCounts,
  validateInquiryForm,
  formatInquiryReference,
} from './vsd-logic';

test('filterProjectsByDiscipline returns all projects when All is selected', () => {
  const result = filterProjectsByDiscipline(CASE_STUDIES, 'All');
  assert.equal(result.length, CASE_STUDIES.length);
});

test('filterProjectsByDiscipline narrows projects accurately by discipline', () => {
  const aerospace = filterProjectsByDiscipline(CASE_STUDIES, 'Aerospace');
  assert.equal(aerospace.length, 1);
  assert.equal(aerospace[0].id, 'helios-star-tracker');

  const ai = filterProjectsByDiscipline(CASE_STUDIES, 'AI Systems');
  assert.equal(ai.length, 1);
  assert.equal(ai[0].id, 'kestrel-edge-inference');
});

test('getDisciplineCounts sums counts consistently with total', () => {
  const counts = getDisciplineCounts(CASE_STUDIES);
  assert.equal(counts.All, CASE_STUDIES.length);
  assert.equal(
    counts.Aerospace + counts['AI Systems'] + counts.Engineering,
    counts.All
  );
});

test('validateInquiryForm rejects empty or invalid inputs with clear messages', () => {
  const result = validateInquiryForm({
    name: 'A',
    email: 'invalid-email',
    organization: '',
    discipline: 'Aerospace',
    brief: 'Too short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.brief);
});

test('validateInquiryForm accepts well-formed project inquiry', () => {
  const result = validateInquiryForm({
    name: 'Elena Vance',
    email: 'elena@orbital-ops.io',
    organization: 'Orbital Ops',
    discipline: 'Aerospace',
    brief:
      'Seeking attitude determination firmware review for our upcoming LEO mission.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('formatInquiryReference produces deterministic reference string', () => {
  const ref = formatInquiryReference(
    new Date('2026-11-21T10:00:00Z'),
    'Aman MB'
  );
  assert.equal(ref, 'VSD-20261121-AM');
});
