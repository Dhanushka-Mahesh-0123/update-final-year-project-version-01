import PageBreadcrumb from "../../components/common/PageBreadCrumb";
import PageMeta from "../../components/common/PageMeta";
import { useThemeClasses } from "../../hooks/useThemeClasses";

export default function MainDashboard() {
  const themeClasses = useThemeClasses();
  
  return (
    <div>
      <PageMeta
        title="React.js Blank Dashboard | TailAdmin - Next.js Admin Dashboard Template"
        description="This is React.js Blank Dashboard page for TailAdmin - React.js Tailwind CSS Admin Dashboard Template"
      />
      <PageBreadcrumb pageTitle="Blank Page" />
      <div className={`
        min-h-screen rounded-2xl border px-5 py-7 xl:px-10 xl:py-12
        ${themeClasses.secondaryBg}
        ${themeClasses.primaryBorder}
        ${themeClasses.transition}
      `}>
        <div className="mx-auto w-full max-w-[630px] text-center">
          <h3 className={`
            mb-4 font-semibold text-theme-xl sm:text-2xl
            ${themeClasses.primaryText}
            ${themeClasses.transition}
          `}>
            MainDashboard Page
          </h3>

          <p className={`
            text-sm sm:text-base
            ${themeClasses.mutedText}
            ${themeClasses.transition}
          `}>
            Start putting content on grids or panels, you can also use different
            combinations of grids. Please check out the dashboard and other pages
          </p>
          
          {/* Example dashboard cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className={`
              p-6 rounded-lg shadow-md border
              ${themeClasses.cardBg}
              ${themeClasses.lightBorder}
              ${themeClasses.transition}
            `}>
              <h4 className={`text-lg font-semibold ${themeClasses.primaryText}`}>
                Sales
              </h4>
              <p className={`text-2xl font-bold mt-2 ${themeClasses.grayText}`}>
                $12,345
              </p>
            </div>
            
            <div className={`
              p-6 rounded-lg shadow-md border
              ${themeClasses.cardBg}
              ${themeClasses.lightBorder}
              ${themeClasses.transition}
            `}>
              <h4 className={`text-lg font-semibold ${themeClasses.primaryText}`}>
                Orders
              </h4>
              <p className={`text-2xl font-bold mt-2 ${themeClasses.grayText}`}>
                1,234
              </p>
            </div>
            
            <div className={`
              p-6 rounded-lg shadow-md border
              ${themeClasses.cardBg}
              ${themeClasses.lightBorder}
              ${themeClasses.transition}
            `}>
              <h4 className={`text-lg font-semibold ${themeClasses.primaryText}`}>
                Customers
              </h4>
              <p className={`text-2xl font-bold mt-2 ${themeClasses.grayText}`}>
                567
              </p>
            </div>
          </div>
          
          {/* Example buttons */}
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <button className={`
              px-6 py-3 rounded-md font-medium
              ${themeClasses.primaryBtn}
              ${themeClasses.transition}
            `}>
              Primary Action
            </button>
            
            <button className={`
              px-6 py-3 rounded-md font-medium border
              ${themeClasses.secondaryBtn}
              ${themeClasses.transition}
            `}>
              Secondary Action
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
