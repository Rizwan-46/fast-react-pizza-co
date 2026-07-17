import { Link, useNavigate } from "react-router-dom";

const className = "text-sm text-blue-500 hover:text-blue-600 hover:underline";

// eslint-disable-next-line react/prop-types
export default function LinkButton({ children, to }) {
  const navigate = useNavigate();

  if (to === "-1") {
    return (
      <button
        type="button"
        className={className}
        onClick={() => {
          navigate("/");
        }}
      >
        {children}
      </button>
    );
  }

  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}
