'use client';

import { ReactNode } from 'react';
import { Modal as RSModal, Button } from 'rsuite';
import styles from './Modal.module.scss';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'full';
  footer?: ReactNode;
  showCloseButton?: boolean;
}

export default function Modal({
  open,
  onClose,
  title,
  children,
  size = 'md',
  footer,
  showCloseButton = true,
}: ModalProps) {
  return (
    <RSModal
      open={open}
      onClose={onClose}
      size={size}
      className={styles.modal}
    >
      {title && (
        <RSModal.Header>
          <RSModal.Title>{title}</RSModal.Title>
        </RSModal.Header>
      )}
      <RSModal.Body>{children}</RSModal.Body>
      {(footer || showCloseButton) && (
        <RSModal.Footer>
          {footer}
          {showCloseButton && !footer && (
            <Button onClick={onClose} appearance="subtle">
              Close
            </Button>
          )}
        </RSModal.Footer>
      )}
    </RSModal>
  );
}

interface QuickViewModalProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}

export function QuickViewModal({ open, onClose, children }: QuickViewModalProps) {
  return (
    <RSModal
      open={open}
      onClose={onClose}
      size="lg"
      className={styles.quickViewModal}
    >
      <RSModal.Body>{children}</RSModal.Body>
    </RSModal>
  );
}
