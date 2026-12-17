import test from 'node:test';
import assert from 'node:assert/strict';
import { validateEnquiryForm } from './enquiryValidation';

test('validateEnquiryForm rejects empty or invalid submissions', () => {
  const empty = validateEnquiryForm({ name: '', email: '', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateEnquiryForm({
    name: 'Elena Rostova',
    email: 'not-an-email',
    message: 'Interested in a private architectural viewing next month.',
  });
  assert.equal(badEmail.valid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);
});

test('validateEnquiryForm accepts valid enquiry details', () => {
  const ok = validateEnquiryForm({
    name: 'Julian Vance',
    email: 'julian@vanceholdings.com',
    message: 'Requesting the private architectural dossier for the Ridge Residence.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});
