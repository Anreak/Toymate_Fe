import {RouterProvider} from "react-router-dom";
import {router} from "./router/routes.tsx";
import {ConfigProvider} from "antd";

function App() {
    return <ConfigProvider
        theme={{
            token: {
                colorPrimary: "#fdc700"
            }
        }}>
        <RouterProvider router={router}/>
    </ConfigProvider>
}

export default App
