import PropTypes from 'prop-types';
import { Modal } from 'antd';
import { Button } from '@/components/ds';
import { useBreakpoint } from '@/hooks/useBreakpoint';

// Shared Block/Deactivate confirmation — plain antd Modal (not Modal.confirm) so wording
// and button tone are fully custom, using the same isMobile-conditional full-width
// treatment CategoryScreen's Drawer already uses for small screens.
const ConfirmActionModal = ({ open, title, description, confirmLabel, confirmVariant = 'primary', danger, loading, onConfirm, onCancel }) => {
  const { isMobile } = useBreakpoint();

  return (
    <Modal
      open={open}
      onCancel={onCancel}
      footer={null}
      closable={!isMobile}
      centered={!isMobile}
      width={isMobile ? '100%' : 420}
      style={isMobile ? { top: 0, maxWidth: '100%', paddingBottom: 0 } : undefined}
      className={isMobile ? '!m-0 !h-dvh !max-w-full [&_.ant-modal-content]:!h-dvh [&_.ant-modal-content]:!rounded-none' : undefined}
      title={title}
      destroyOnClose
      // footer={null} drops antd's own footer spacer, which otherwise balances the
      // header's margin — without this the button row sits noticeably closer to the
      // bottom edge than the title sits to the top. Pin content/body padding explicitly
      // (24px content edges, 16px header gap, matching spacing.lg/base in theme/tokens.js)
      // so both edges read as even regardless of antd's own header/footer defaults.
      styles={{ content: { padding: 24 }, header: { marginBottom: 16 }, body: { padding: 0 } }}
    >
      <p className="mb-6 text-sm text-ink-secondary dark:text-ink-secondary-dark">{description}</p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button variant={confirmVariant} danger={danger} loading={loading} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
};

ConfirmActionModal.propTypes = {
  open: PropTypes.bool.isRequired,
  title: PropTypes.node.isRequired,
  description: PropTypes.node.isRequired,
  confirmLabel: PropTypes.node.isRequired,
  confirmVariant: PropTypes.oneOf(['primary', 'secondary']),
  danger: PropTypes.bool,
  loading: PropTypes.bool,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};

export default ConfirmActionModal;
