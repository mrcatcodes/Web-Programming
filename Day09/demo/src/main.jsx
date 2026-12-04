import { createRoot } from 'react-dom/client'
// import Parent from './Parent'
import Launcher from './routesdemo/launcher'
import { BrowserRouter } from 'react-router-dom'
// import Home from './home'
// import Demo from './demo'

// createRoot(document.getElementById('root')).render(<Home/>)
// createRoot(document.getElementById('root')).render(<Demo/>)
// createRoot(document.getElementById('root')).render(<Parent/>)

createRoot(document.getElementById('root')).render(<BrowserRouter>
                                                            <Launcher/>
                                                    </BrowserRouter>)
