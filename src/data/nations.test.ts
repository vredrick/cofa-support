import { describe, it, expect } from 'vitest';
import { FSM_PASSPORT_INFO } from './nations';
import fsmContent from '../../public/content/fsm.json';

describe('FSM_PASSPORT_INFO', () => {
  it('has requirements list', () => {
    expect(FSM_PASSPORT_INFO.requirements.length).toBeGreaterThan(0);
  });

  it('has fees with label and amount', () => {
    expect(FSM_PASSPORT_INFO.fees.length).toBeGreaterThan(0);
    for (const fee of FSM_PASSPORT_INFO.fees) {
      expect(fee.label).toBeTruthy();
      expect(fee.amount).toMatch(/^\$/);
    }
  });

  it('has processing time entries', () => {
    expect(FSM_PASSPORT_INFO.processingTime.length).toBeGreaterThan(0);
    for (const pt of FSM_PASSPORT_INFO.processingTime) {
      expect(pt.label).toBeTruthy();
      expect(pt.duration).toBeTruthy();
    }
  });

  it('has at least one office', () => {
    expect(FSM_PASSPORT_INFO.offices.length).toBeGreaterThan(0);
    for (const office of FSM_PASSPORT_INFO.offices) {
      expect(office.name).toBeTruthy();
      expect(office.address).toBeTruthy();
    }
  });
});

describe('FSM_PASSPORT_INFO parity with the published content file', () => {
  it('matches public/content/fsm.json, which the iOS app fetches', () => {
    expect(FSM_PASSPORT_INFO).toEqual({
      requirements: fsmContent.requirements,
      fees: fsmContent.fees,
      processingTime: fsmContent.processingTime,
      offices: fsmContent.offices,
    });
  });

  it('mails applications to the Division of Immigration in Palikir', () => {
    expect(FSM_PASSPORT_INFO.offices[0].name).toContain('Division of Immigration');
    expect(FSM_PASSPORT_INFO.offices[0].address).toContain('P.O. Box PS-157, Palikir');
    expect(JSON.stringify(FSM_PASSPORT_INFO)).not.toMatch(/PS-123|\$80|Fort Street|Hagatna/);
  });
});
