import { Outlet } from "react-router";
import CommonLayout from "./lasyout/commonLayout";

function App() {
  return (
    <>
      <CommonLayout>
        <Outlet />
      </CommonLayout>
    </>
  );
}

export default App;
