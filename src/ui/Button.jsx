import { Link } from "react-router-dom";
const base =
  "rounded-full bg-yellow-400 tracking-wider font-semibold uppercase text=stone-800 hover:bg-yellow-300 transition-all duration-300 focus:outline-none focus:ring  focus:bg-yellow-300 focus:ring-yellow-300 focus:ring-offset-2 disabled:cursor-not-allowed";
// eslint-disable-next-line react/prop-types
export default function Button({ children, disabled, to, type, onClick }) {
  const style = {
    primary: base + " px-4 py-3 md:px-6 md:py-4",
    small: base + " px-4 py-2 md:px-5 md:py-2.5 text-sm",
    secondary:
      "rounded-full tracking-wider border-2 border-stone-300 font-semibold uppercase text=stone-800 hover:bg-stone-200 hover:opacity-75 transition-all duration-300 focus:outline-none  disabled:cursor-not-allowed  px-4 py-2 md:px-5 md:py-2 text-sm ",
    round: base + " px-3 py-1 sm:px-4 sm:py-2 rounded-full",
  };
  if (to) {
    return (
      <Link to={to} className={style[type]}>
        {children}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button disabled={disabled} onClick={onClick} className={style[type]}>
        {children}
      </button>
    );
  }
  return (
    <button disabled={disabled} className={style[type]}>
      {children}
    </button>
  );
}
