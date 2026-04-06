import React from 'react';
import { maskCardNumber, validateLuhn } from '../utils/luhnValidator';

const CardRow = ({ card, isSelected, onSelect, onCancel, onViewDetails, isAccountClosed, cancelStatus }) => {
  
  // Validation checks
  const isActive = card.cardStatus === 'Active';
  const isCancelling = cancelStatus.id === card.id && cancelStatus.loading;
  const cancelError = cancelStatus.id === card.id && cancelStatus.error;

  const handleCancelClick = (e) => {
    e.stopPropagation();
    onCancel();
  };

  const handleViewClick = (e) => {
    e.stopPropagation();
    onViewDetails();
  };

  const isLuhnValid = validateLuhn(card.cardNumber);

  return (
    <tr 
      className={isSelected ? 'selected-row' : ''} 
      onClick={onSelect}
      style={{ cursor: 'pointer' }}
    >
      <td className="radio-cell" onClick={(e) => e.stopPropagation()}>
        <input 
          type="radio" 
          name="cardSelection" 
          checked={isSelected}
          onChange={onSelect}
        />
      </td>
      <td>
        <div>{maskCardNumber(card.cardNumber)}</div>
        {!isLuhnValid && <div className="text-sm" style={{ color: 'var(--warning-color)' }}>Invalid Luhn</div>}
      </td>
      <td>{card.cardType}</td>
      <td>
        <span className={`badge ${card.cardStatus.toLowerCase()}`}>
          {card.cardStatus}
        </span>
      </td>
      <td className="actions" onClick={(e) => e.stopPropagation()}>
        <button 
          className="btn btn-secondary text-sm" 
          onClick={handleViewClick}
          disabled={isAccountClosed}
        >
          View Details
        </button>
        <button 
          className="btn btn-danger text-sm" 
          onClick={handleCancelClick}
          disabled={!isActive || isAccountClosed || isCancelling}
        >
          {isCancelling ? 'Cancelling...' : 'Cancel'}
        </button>
        {cancelError && (
          <div className="inline-error">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            {cancelError}
          </div>
        )}
      </td>
    </tr>
  );
};

export default CardRow;
