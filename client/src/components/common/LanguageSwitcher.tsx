// import React from 'react';
// import { Box, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent } from '@mui/material';
// import { useI18nContext } from '../i18n/I18nContext';

// const LanguageSwitcher: React.FC = () => {
//   const { language, changeLanguage, availableLanguages } = useI18nContext();

//   const handleLanguageChange = (event: SelectChangeEvent<string>) => {
//     changeLanguage(event.target.value);
//   };

//   return (
//     <Box sx={{ minWidth: 120 }}>
//       <FormControl fullWidth size="small">
//         <InputLabel id="language-select-label">Language</InputLabel>
//         <Select
//           labelId="language-select-label"
//           id="language-select"
//           value={language}
//           label="Language"
//           onChange={handleLanguageChange}
//         >
//           {Object.entries(availableLanguages).map(([code, { nativeName }]) => (
//             <MenuItem key={code} value={code}>
//               {nativeName}
//             </MenuItem>
//           ))}
//         </Select>
//       </FormControl>
//     </Box>
//   );
// };

// export default LanguageSwitcher;
