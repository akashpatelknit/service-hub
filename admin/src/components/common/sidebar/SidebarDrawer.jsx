import { Drawer } from 'antd';
import PropTypes from 'prop-types';
import Sidebar from './main-sidebar';

// Mobile-only slide-in nav — wraps the existing Sidebar verbatim (same Menu config,
// nav data, styling) inside antd's Drawer so it inherits the app's theme tokens and
// closes on backdrop tap for free. Always renders expanded (never icon-only) and
// closes itself when a nav item is selected via Sidebar's `onNavigate`.
const SidebarDrawer = ({ open, onClose }) => (
  <Drawer
    placement="left"
    width={260}
    closable={false}
    open={open}
    onClose={onClose}
    styles={{ body: { padding: 0 } }}
  >
    <Sidebar collapsed={false} topOffset={false} onNavigate={onClose} />
  </Drawer>
);

SidebarDrawer.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default SidebarDrawer;
