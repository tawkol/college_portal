// import React, { createContext, useState, useContext, ReactNode } from 'react';
// import { i18n } from './index';
// import { LANGUAGES } from './i18n';

// // Define the context type
// interface I18nContextType {
//   language: string;
//   changeLanguage: (lng: string) => void;
//   availableLanguages: typeof LANGUAGES;
// }

// // Create the context
// const I18nContext = createContext<I18nContextType>({
//   language: 'en',
//   changeLanguage: () => {},
//   availableLanguages: LANGUAGES
// });

// // Provider component
// interface I18nProviderProps {
//   children: ReactNode;
// }

// export const I18nProvider: React.FC<I18nProviderProps> = ({ children }) => {
//   const [language, setLanguage] = useState(i18n.language);

//   const changeLanguage = (lng: string) => {
//     i18n.changeLanguage(lng).then(() => {
//       setLanguage(lng);
//     }).catch(error => {
//       console.error('Failed to change language:', error);
//     });
//   };

//   return (
//     <I18nContext.Provider value={{
//       language,
//       changeLanguage,
//       availableLanguages: LANGUAGES
//     }}>
//       {children}
//     </I18nContext.Provider>
//   );
// };

// // Custom hook for using the i18n context
// export const useI18nContext = () => useContext(I18nContext);
