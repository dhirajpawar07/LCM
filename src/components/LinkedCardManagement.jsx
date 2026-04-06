import React, { useState, useEffect } from 'react';
import CardTable from './CardTable';
import ViewDetailsModal from './ViewDetailsModal';
import { fetchCards, cancelCardApi } from '../services/cardService';

const LinkedCardManagement = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  
  // Toggles for simulating complex business logic
  const [isAccountClosed, setIsAccountClosed] = useState(false);
  const [simulateUnauthorized, setSimulateUnauthorized] = useState(false);

  // Status handling
  const [cancelStatus, setCancelStatus] = useState({ id: null, loading: false, error: null });
  const [toast, setToast] = useState(null);
  const [viewDetailsCard, setViewDetailsCard] = useState(null);

  // Fetch initial data
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCards();
        setCards(data);
      } catch (err) {
        console.error("Failed to load cards", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Clear toast after 5s
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Handle Account Closure Toggle
  const handleToggleAccountClosed = () => {
    const newStatus = !isAccountClosed;
    
    // Validation: All cards must be cancelled prior to account closure
    if (newStatus === true) {
        const activeCards = cards.filter(c => c.cardStatus === 'Active');
        if (activeCards.length > 0) {
            setToast({
                type: 'warning',
                message: 'Validation Error: All active cards must be cancelled prior to account closure.'
            });
            return;
        }
    }

    setIsAccountClosed(newStatus);
    setSelectedId(null); // Clear selection

    if (newStatus) {
      setToast({
        type: 'info', // Post-Closure Behavior
        message: 'Account closed - transactions are not permitted'
      });
    }
  };

  const handleCancelCard = async (id) => {
    if (isAccountClosed) return;

    const card = cards.find(c => c.id === id);
    if (!card || card.cardStatus !== 'Active') return; // Business logic

    if (cancelStatus.loading) {
        // Business logic: Multiple cards cannot be cancelled simultaneously
        setToast({ 
            type: 'warning', 
            message: 'A cancellation is already in progress. Only one card can be cancelled at a time.' 
        });
        return;
    }

    setCancelStatus({ id, loading: true, error: null });
    setToast(null);

    try {
      await cancelCardApi(id, simulateUnauthorized);
      
      // Success: update card status
      setCards(prevCards => 
        prevCards.map(c => 
          c.id === id ? { ...c, cardStatus: 'Cancelled' } : c
        )
      );
      setCancelStatus({ id: null, loading: false, error: null });

      // Unselect if the cancelled card was selected
      if (selectedId === id) setSelectedId(null);

    } catch (err) {
      if (err.type === 'UNAUTHORIZED') {
        // Popup Errors handling
        setToast({ type: 'error', message: err.message });
        setCancelStatus({ id: null, loading: false, error: null });
      } else {
        // Inline Errors handling
        setCancelStatus({ id, loading: false, error: err.message });
      }
    }
  };

  const handleCancelSelected = () => {
    if (selectedId) {
      handleCancelCard(selectedId);
    }
  };

  if (loading) {
    return <div className="spinner" />;
  }

  // Calculate if selected card is active for the main button
  const selectedCard = cards.find(c => c.id === selectedId);
  const isSelectedActive = selectedCard?.cardStatus === 'Active';

  return (
    <div className="app-container">
      <div className="controls-header">
        <div>
            <h1>Linked Card Management</h1>
            <p className="text-sm">View, manage, and cancel your linked cards below.</p>
        </div>
        
        <div className="toggles">
            <label className="toggle-label">
                <div className="switch">
                    <input 
                        type="checkbox" 
                        checked={simulateUnauthorized}
                        onChange={(e) => setSimulateUnauthorized(e.target.checked)}
                    />
                    <span className="slider"></span>
                </div>
                Simulate Unauthorized User
            </label>

            <label className="toggle-label">
                <div className="switch">
                    <input 
                        type="checkbox" 
                        checked={isAccountClosed}
                        onChange={handleToggleAccountClosed}
                    />
                    <span className="slider"></span>
                </div>
                Close Account
            </label>
        </div>
      </div>

      <CardTable 
        cards={cards}
        selectedId={selectedId}
        onSelect={setSelectedId}
        onCancel={handleCancelCard}
        onViewDetails={setViewDetailsCard}
        isAccountClosed={isAccountClosed}
        cancelStatus={cancelStatus}
      />

      <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
        <button 
            className="btn btn-secondary"
            onClick={() => setViewDetailsCard(selectedCard)}
            disabled={!selectedId || isAccountClosed}
        >
            View Details
        </button>
        <button 
            className="btn btn-danger"
            onClick={handleCancelSelected}
            disabled={!selectedId || !isSelectedActive || isAccountClosed || cancelStatus.loading}
        >
            Cancel Selected
        </button>
      </div>

      {viewDetailsCard && (
        <ViewDetailsModal 
          card={viewDetailsCard}
          onClose={() => setViewDetailsCard(null)}
        />
      )}

      {toast && (
        <div className="toast-container">
            <div className={`toast ${toast.type}`}>
                <span className="toast-message">{toast.message}</span>
            </div>
        </div>
      )}
    </div>
  );
};

export default LinkedCardManagement;
