import { useState, useContext } from "react";
import { FeatureFlagContext } from "../FeatureFlagContext";
import "./FeatureFlagAdmin.css";

const FeatureFlagAdmin = () => {
  const { flags, updateFlag, createFlag, deleteFlag } =
    useContext(FeatureFlagContext);
  const [newFlagName, setNewFlagName] = useState("");
  const [newFlagEnabled, setNewFlagEnabled] = useState(false);
  const [error, setError] = useState("");

  // Clear error after 3 seconds
  const showError = (message) => {
    setError(message);
    setTimeout(() => setError(""), 3000);
  };

  const handleCreateFlag = async (e) => {
    e.preventDefault();
    if (!newFlagName.trim()) {
      showError("Flag name is required");
      return;
    }

    const success = await createFlag(newFlagName, newFlagEnabled);
    if (success) {
      setNewFlagName("");
      setNewFlagEnabled(false);
      setError("");
    } else {
      showError("Failed to create feature flag");
    }
  };

  const handleUpdateFlag = async (flagName, enabled) => {
    const success = await updateFlag(flagName, enabled);
    if (!success) {
      showError(`Failed to update ${flagName}`);
    }
  };

  const handleDeleteFlag = async (flagName) => {
    if (
      window.confirm(
        `Are you sure you want to delete the feature flag "${flagName}"?`
      )
    ) {
      const success = await deleteFlag(flagName);
      if (!success) {
        showError(`Failed to delete ${flagName}`);
      }
    }
  };

  return (
    <div className="feature-flag-admin">
      <h2>Feature Flag Management</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleCreateFlag} className="create-flag-form">
        <h3>Create New Feature Flag</h3>
        <div className="form-group">
          <input
            type="text"
            value={newFlagName}
            onChange={(e) => {
              setNewFlagName(e.target.value);
              if (error) setError("");
            }}
            placeholder="Enter flag name"
            className="input-field"
          />
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={newFlagEnabled}
              onChange={(e) => setNewFlagEnabled(e.target.checked)}
            />
            Enabled
          </label>
          <button type="submit" className="create-button">
            Create Flag
          </button>
        </div>
      </form>

      <div className="flags-list">
        <h3>Existing Feature Flags</h3>
        {Object.entries(flags).map(([flagName, enabled]) => (
          <div key={flagName} className="flag-item">
            <span className="flag-name">{flagName}</span>
            <div className="flag-controls">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={enabled}
                  onChange={(e) => handleUpdateFlag(flagName, e.target.checked)}
                />
                <span className="slider"></span>
              </label>
              <button
                onClick={() => handleDeleteFlag(flagName)}
                className="delete-button"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeatureFlagAdmin;
