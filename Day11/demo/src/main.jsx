import { createRoot } from 'react-dom/client'
import Parent from './parent.jsx'
import DataContext from './DataContext.jsx'

// createRoot(document.getElementById('root')).render(
// <DataContext.Provider value={"PQR"}>
//     <Parent/>
// </DataContext.Provider>
// )



createRoot(document.getElementById('root')).render(<Parent/>)
