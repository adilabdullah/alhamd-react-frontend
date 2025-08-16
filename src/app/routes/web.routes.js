import ImagesView from "../views/images";
import FullView from "../views/images/FullView";

const WebRoutes = [
  {
    path: "/",
    component: <ImagesView />
  },
  {
    path: "/:name",
    component: <FullView />
  },
]

export default WebRoutes;