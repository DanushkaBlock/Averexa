'use client';

import { useEffect } from 'react';
import { X } from 'lucide-react';
import { JURISDICTIONS } from '../data/averexaData';

export type LegalTopic = 'privacy' | 'terms' | 'entities' | null;

interface LegalModalProps {
  topic: LegalTopic;
  onClose: () => void;
}

export function LegalModal({ topic, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!topic) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;

  const titles: Record<Exclude<LegalTopic, null>, string> = {
    privacy: 'Privacy Notice',
    terms: 'Terms of Engagement',
    entities: 'Registered Legal Entities',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C18]/70 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-[#F5F3EE] text-[#141D1A] border border-[#DEDAD0] max-h-[85vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-[#DEDAD0]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5C6460]">
              Averexa Global Group
            </p>
            <h3 id="legal-modal-title" className="font-serif text-2xl text-[#141D1A] mt-1">
              {titles[topic]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-11 h-11 inline-flex items-center justify-center border border-[#DEDAD0] text-[#141D1A] hover:bg-[#0F1C18] hover:text-[#F5F3EE] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 text-sm leading-relaxed text-[#424B47]">
          {topic === 'entities' && (
            <>
              <p>
                Averexa Global operates through four locally incorporated and staffed legal
                entities. Client engagements are contracted through the entity most appropriate for
                the governing law, banking corridor, and regulatory filings required.
              </p>
              <div className="border border-[#DEDAD0] divide-y divide-[#DEDAD0] bg-[#FAF9F6]">
                {JURISDICTIONS.map((item) => (
                  <div key={item.id} className="p-4 flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#C85028] w-10 shrink-0">
                      {item.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#141D1A]">{item.entityName}</p>
                      <p className="text-xs text-[#5C6460] mt-0.5">{item.registrationNote}</p>
                      <p className="font-mono text-[11px] text-[#5C6460] mt-1.5">
                        Primary practices: {item.practices}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {topic === 'privacy' && (
            <>
              <p>
                Details submitted via the Averexa Global enquiry form are used solely to review your
                mandate brief, route your enquiry to the closest regional desk, and correspond with
                you regarding potential engagement.
              </p>
              <p>
                We do not sell client contact data, deploy third-party advertising trackers, or
                share mandate briefs outside the Averexa Global entities necessary to evaluate your
                request. Compliance and KYC records are processed in accordance with applicable US,
                UK GDPR, UAE DIFC/Federal, and Sri Lankan data protection frameworks.
              </p>
              <p className="text-xs text-[#5C6460] border-t border-[#DEDAD0] pt-4">
                Data requests may be directed to{' '}
                <span className="text-[#141D1A] font-medium">hello@averexaglobal.com</span>.
              </p>
            </>
          )}

          {topic === 'terms' && (
            <>
              <p>
                Information published on this website is provided for general corporate reference
                and does not constitute formal legal, tax, immigration, or regulated financial
                advice prior to a signed engagement letter.
              </p>
              <p>
                Every Averexa Global mandate is governed by a written Statement of Work specifying
                the contracting Averexa entity, milestone deliverables, fixed-fee schedule,
                counterparty KYC requirements, and reporting cadence.
              </p>
              <p className="text-xs text-[#5C6460] border-t border-[#DEDAD0] pt-4">
                All counterparties are subject to mandatory identity and sanctions verification
                prior to commercial introductions or banking dossier preparation.
              </p>
            </>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#DEDAD0] flex justify-end bg-[#EFECE5]">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 min-h-[44px] bg-[#0F1C18] text-[#F5F3EE] text-xs font-medium hover:bg-[#1E332C] transition-colors cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
