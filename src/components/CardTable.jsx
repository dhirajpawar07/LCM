import React from 'react';
import CardRow from './CardRow';

const CardTable = ({ cards, selectedId, onSelect, onCancel, onViewDetails, isAccountClosed, cancelStatus }) => {
  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th className="radio-cell">Select</th>
            <th>Card Number</th>
            <th>Card Type</th>
            <th>Card Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cards.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-secondary)' }}>
                No tied cards found.
              </td>
            </tr>
          ) : (
            cards.map(card => (
              <CardRow 
                key={card.id} 
                card={card} 
                isSelected={selectedId === card.id}
                onSelect={() => onSelect(card.id)}
                onCancel={() => onCancel(card.id)}
                onViewDetails={() => onViewDetails(card)}
                isAccountClosed={isAccountClosed}
                cancelStatus={cancelStatus}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default CardTable;
