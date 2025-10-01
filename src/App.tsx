import CesiumGlobe from './components/CesiumGlobe'
import './App.css'

function App() {
  return (
    <div className="App">
      <div className="map-container">
        <CesiumGlobe />
      </div>
      <div className="ui-bar">
        <div className="ui-content">
          <div className="ui-section">
            <span className="ui-label">Camera Position:</span>
            <span className="ui-value" id="camera-position">Loading...</span>
          </div>
          <div className="ui-section">
            <span className="ui-label">Entities:</span>
            <span className="ui-value" id="entity-count">1</span>
          </div>
          <div className="ui-section">
            <button className="ui-button" onClick={() => window.location.reload()}>
              Reset View
            </button>
          </div>
          <div className="ui-section">
            <button className="ui-button" onClick={() => {
              const viewer = (window as any).cesiumViewer;
              if (viewer) {
                viewer.camera.flyHome(2.0);
              }
            }}>
              Fly Home
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
