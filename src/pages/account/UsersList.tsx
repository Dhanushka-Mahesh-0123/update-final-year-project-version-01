import FiltersAndControl from "../../components/account/FiltersAndControl";
import { StatisticsCards } from "../../components/account/StatisticsCards";
import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useThemeClasses } from "../../hooks/useThemeClasses";

export default function UsersList() {
  const themeClasses = useThemeClasses();
  return (
    <div>
      <PageMeta
        title="Orio Ice-Cream | Users List"
        description="This is React.js Blank Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Users List" />
      <div className={`
      min-h-screen rounded-2xl border px-5 py-7 xl:px-10 xl:py-12
      ${themeClasses.secondaryBg}
        ${themeClasses.primaryBorder}
        ${themeClasses.transition}`}>

        <StatisticsCards />
        <FiltersAndControl />

      </div>
    </div>
  );
}
