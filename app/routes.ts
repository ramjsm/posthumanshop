import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("cart", "routes/cart.tsx"),
  route("confirmation", "routes/confirmation.tsx"),
] satisfies RouteConfig;
