import React from 'react';
import Card from './Card';
import Button from './Button';
import { X, Volume2 } from 'lucide-react';
import { speak } from '../../utils/audio';

export default function PopupModal({
  isOpen,
  onClose,
  title,
  icon = '💡',
  children,
  confirmText = 'Got it!',
  onConfirm,
  cancelText,
  onCancel,
  variant = 'info', // 'info' | 'success' | 'error' | 'warning' | 'hint'
  audioText,
  audioEnabled = true
}) {
  if (!isOpen) return null;

  const handleSpeak = () => {
    if (audioText) {
      speak(audioText, audioEnabled);
    }
  };

  const getBorderColor = () => {
    switch (variant) {
      case 'success': return 'var(--green)';
      case 'error': return 'var(--red)';
      case 'warning': return 'var(--coral)';
      case 'hint': return 'var(--gold)';
      default: return 'var(--purple-light)';
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <Card
        className={`popup-modal modal-variant-${variant} pop-in`}
        onClick={(e) => e.stopPropagation()}
        style={{ borderTop: `4px solid ${getBorderColor()}` }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <div className="modal-header">
          <div className="modal-icon">{icon}</div>
          <h3 className="modal-title">{title}</h3>
          {audioText && (
            <button
              className="modal-audio-btn"
              onClick={handleSpeak}
              title="Listen to explanation"
              aria-label="Listen to explanation"
            >
              <Volume2 size={18} color="var(--gold)" />
            </button>
          )}
        </div>

        <div className="modal-body">
          {children}
        </div>

        <div className="modal-actions">
          {onCancel && cancelText && (
            <Button variant="outline" className="btn-sm" onClick={onCancel}>
              {cancelText}
            </Button>
          )}
          <Button
            variant={variant === 'success' ? 'green' : 'primary'}
            className="btn-sm"
            onClick={onConfirm || onClose}
          >
            {confirmText}
          </Button>
        </div>
      </Card>
    </div>
  );
}
