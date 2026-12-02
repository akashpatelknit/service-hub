import { Button as AntdButton } from 'antd';
import PropTypes from 'prop-types';

/**
 * The only 4 button presets allowed in the admin panel — see Step 2 of the design
 * system brief. No ad hoc button styling outside these; every variant shares the
 * same height/radius/font-weight (set globally via antdTheme.js's `components.Button`)
 * and only fill/border/text color differ, all token-driven so both themes stay correct.
 *
 *   primary    solid brand fill      — main actions ("Add Category")
 *   secondary  outline, colored      — secondary actions ("Export Category")
 *   tertiary   text-only, colored    — inline actions
 *   icon       circular icon trigger — row "⋮" overflow, toolbar icon buttons
 */
const toneClasses = {
  primary: 'text-primary dark:text-primary-dark',
  secondary: 'text-secondary dark:text-secondary-dark',
  danger: 'text-danger dark:text-danger-dark',
  neutral: 'text-ink-secondary dark:text-ink-secondary-dark',
};

const toneHoverBg = {
  primary: 'hover:bg-primary-subtle dark:hover:bg-primary-dark-subtle',
  secondary: 'hover:bg-secondary-subtle dark:hover:bg-secondary-dark-subtle',
  danger: 'hover:bg-danger-subtle dark:hover:bg-danger-dark-subtle',
  neutral: 'hover:bg-surface-sunken dark:hover:bg-surface-dark-sunken',
};

const Button = ({ variant = 'primary', tone = 'primary', danger = false, icon, children, className = '', ...props }) => {
  const effectiveTone = danger ? 'danger' : tone;

  if (variant === 'icon') {
    return (
      <AntdButton
        {...props}
        type="text"
        shape="circle"
        icon={icon}
        className={`flex h-11 w-11 items-center justify-center border-0 transition-theme ${toneClasses[effectiveTone]} ${toneHoverBg[effectiveTone]} ${className}`}
      >
        {children}
      </AntdButton>
    );
  }

  if (variant === 'secondary') {
    return (
      <AntdButton
        {...props}
        type="default"
        icon={icon}
        danger={danger}
        className={`border transition-theme ${
          danger
            ? 'border-danger text-danger dark:border-danger-dark dark:text-danger-dark hover:bg-danger-subtle dark:hover:bg-danger-dark-subtle'
            : 'border-secondary text-secondary dark:border-secondary-dark dark:text-secondary-dark hover:bg-secondary-subtle dark:hover:bg-secondary-dark-subtle'
        } ${className}`}
      >
        {children}
      </AntdButton>
    );
  }

  if (variant === 'tertiary') {
    return (
      <AntdButton
        {...props}
        type="text"
        icon={icon}
        danger={danger}
        className={`border-0 transition-theme ${toneClasses[effectiveTone]} ${toneHoverBg[effectiveTone]} ${className}`}
      >
        {children}
      </AntdButton>
    );
  }

  // primary (default) — solid fill, reads off antd's colorPrimary/colorError token
  return (
    <AntdButton {...props} type="primary" danger={danger} icon={icon} className={`transition-theme ${className}`}>
      {children}
    </AntdButton>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(['primary', 'secondary', 'tertiary', 'icon']),
  tone: PropTypes.oneOf(['primary', 'secondary', 'danger', 'neutral']),
  danger: PropTypes.bool,
  icon: PropTypes.node,
  children: PropTypes.node,
  className: PropTypes.string,
};

export default Button;
