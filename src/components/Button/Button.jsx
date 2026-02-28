import styles from "./Button.module.css";

const Button = ({ IsOutline, icon, text, ...rest }) => {
  return (
    <>
      <button
        {...rest}
        className={IsOutline ? styles.outline_btn : styles.primary_btn}
      >
        {icon}
        {text}
      </button>
    </>
  );
};

export default Button;
