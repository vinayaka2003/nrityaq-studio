import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { EDITORIAL_EASE } from '../Motion/MotionPrimitives';
import './Button.css';

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  onClick,
  fullWidth = false,
  ...rest
}) {
  const classes = [
    'nq-btn',
    `nq-btn--${variant}`,
    `nq-btn--${size}`,
    fullWidth ? 'nq-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const motionProps = {
    whileHover: variant === 'ghost' ? { x: 3 } : { y: -2 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.18, ease: EDITORIAL_EASE },
  };

  if (to) {
    return (
      <motion.span className="nq-btn-wrap" {...motionProps}>
        <Link to={to} className={classes} {...rest}>
          {children}
        </Link>
      </motion.span>
    );
  }

  if (href) {
    return (
      <motion.span className="nq-btn-wrap" {...motionProps}>
        <a href={href} className={classes} {...rest}>
          {children}
        </a>
      </motion.span>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
