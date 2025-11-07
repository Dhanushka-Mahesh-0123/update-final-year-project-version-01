import AccountCreateForm from "../../components/account/AccountsCreateForm";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useThemeClasses } from "../../hooks/useThemeClasses";

export default function AccountCreate() {
  const themeClasses = useThemeClasses();
  return (
    <div>
      <PageMeta
        title="Orio Ice-Cream | Account Create"
        description="This is React.js Blank Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Account Create" />
      <div className={`
      min-h-screen rounded-2xl border px-5 py-7 xl:px-10 xl:py-12
      ${themeClasses.secondaryBg}
        ${themeClasses.primaryBorder}
        ${themeClasses.transition}`}>

        <AccountCreateForm />


      </div>
    </div>
  );
}
