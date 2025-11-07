import { useEffect } from "react";
import type { ReactNode } from "react";

const PageMeta = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Update or create meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      metaDescription.setAttribute('content', description);
      document.head.appendChild(metaDescription);
    }

    // Cleanup function to restore previous title
    return () => {
      // Optionally restore to a default title when component unmounts
      // document.title = 'Your App Name';
    };
  }, [title, description]);

  return null; // This component doesn't render anything
};

export const AppWrapper = ({ children }: { children: ReactNode }) => (
  <>{children}</>
);

export default PageMeta;
