import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import { ScrollToTop } from "./components/common/ScrollToTop";
import AppLayout from "./layout/AppLayout";
import MainDashboard from "./pages/Dashboard/MainDashboard";
import Branch from "./pages/Branches/Branch";
import Customer from "./pages/Customers/Customer";
import Discount from "./pages/Discounts/Discount";
import Ingredient from "./pages/Ingredients/Ingredient";
import Inventory from "./pages/Inventory/Inventory";
import Manufacture from "./pages/Manufactures/Manufacture";
import Product from "./pages/Products/Product";
import Report from "./pages/Reports/Report";
import Sales from "./pages/Sales/Sales";
import Settings from "./pages/Settings/Settings";
import Supplier from "./pages/Suppliers/Supplier";
import SignIn from "./pages/Auth/SignIn";
import BranchList from "./pages/Branches/BrachList";
import AccountCreate from "./pages/account/AccountCreate";
import UsersList from "./pages/account/UsersList";

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Auth Layout */}
        <Route path="/signin" element={<SignIn />} />

        {/* Dashboard Layout */}
        <Route element={<AppLayout />}>
          <Route index path="/main" element={<MainDashboard />} />

          {/* Others Page */}
          <Route path="/branch/new" element={<Branch />} />
          <Route path="/branch/list" element={<BranchList />} />
          <Route path="/customer" element={<Customer />} />
          <Route path="/discount/new" element={<Discount />} />
          <Route path="/ingredient/new" element={<Ingredient />} />
          <Route path="/inventory/new" element={<Inventory />} />
          <Route path="/manufacture/new" element={<Manufacture />} />
          <Route path="/user/account" element={<AccountCreate />} />
          <Route path="/user/list" element={<UsersList />} />
          <Route path="/product/new" element={<Product />} />
          <Route path="/report" element={<Report />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/supplier" element={<Supplier />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
