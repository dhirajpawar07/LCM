import React from 'react';
import { maskCardNumber } from '../utils/luhnValidator';

const ViewDetailsModal = ({ card, onClose }) => {
  if (!card) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Card Details</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <div className="detail-row">
            <span className="detail-label">Card Number</span>
            <span className="detail-value">{maskCardNumber(card.cardNumber)}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Card Type</span>
            <span className="detail-value">{card.cardType}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Status</span>
            <span className="detail-value">
              <span className={`badge ${card.cardStatus.toLowerCase()}`}>
                {card.cardStatus}
              </span>
            </span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Card ID Reference</span>
            <span className="detail-value">{card.id}</span>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailsModal;
