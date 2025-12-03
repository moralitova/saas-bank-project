import { useRef, useCallback } from 'react';

/**
 * React hook for handling link actions (onClick handlers that show/hide elements)
 * This replicates the functionality from HTML export but in a React-friendly way
 */
function useLinkActions() {
  // Track toggle states for elements with toggle behavior
  // Using ref to avoid stale closures and unnecessary re-renders
  const toggleStatesRef = useRef({});

  /**
   * Parse CSS string into an object
   * Example: "display:flex;width:100px;" -> { display: "flex", width: "100px" }
   */
  const parseCSS = useCallback((cssString) => {
    const cssObject = {};
    if (!cssString) return cssObject;

    const declarations = cssString.split(';').filter(d => d.trim());
    declarations.forEach(declaration => {
      const [property, value] = declaration.split(':').map(s => s.trim());
      if (property && value) {
        // Convert kebab-case to camelCase for React inline styles
        const camelProperty = property.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        cssObject[camelProperty] = value;
      }
    });
    return cssObject;
  }, []);

  /**
   * Generate CSS string from object
   * Example: { display: "flex", width: "100px" } -> "display: flex; width: 100px;"
   */
  const generateCSSString = useCallback((cssObject) => {
    return Object.entries(cssObject)
      .map(([property, value]) => {
        // Convert camelCase back to kebab-case for CSS
        const kebabProperty = property.replace(/([A-Z])/g, '-$1').toLowerCase();
        return `${kebabProperty}: ${value}`;
      })
      .join('; ');
  }, []);

  /**
   * Whitelist of allowed CSS properties for security
   * Only these properties can be modified through link actions
   */
  const whitelist = [
    "marginLeft", "marginTop", "marginRight", "marginBottom",
    "margin-left", "margin-top", "margin-right", "margin-bottom",
    "width", "height", "minWidth", "maxWidth", "minHeight", "maxHeight",
    "display", "position"
  ];

  /**
   * Filter CSS object to only include whitelisted properties
   */
  const filterWhitelistedCSS = useCallback((cssObject) => {
    const filtered = {};
    Object.keys(cssObject).forEach(property => {
      // Check both camelCase and kebab-case versions
      const kebabProperty = property.replace(/([A-Z])/g, '-$1').toLowerCase();
      if (whitelist.includes(property) || whitelist.includes(kebabProperty)) {
        filtered[property] = cssObject[property];
      }
    });
    return filtered;
  }, []);

  /**
   * Main handler for link click actions
   * @param {Object} actionData - The action data from data-link-action attribute
   * @param {Event} event - The click event
   */
  const handleLinkClickAction = useCallback((actionData, event) => {
    console.log('[useLinkActions] Processing action data:', actionData);

    // Process each action in the actionData object
    Object.values(actionData).forEach((actionObject) => {
      console.log('[useLinkActions] Processing individual action:', actionObject);

      const { targetElementId, cssCode, toggleBehaviour = false } = actionObject;

      if (!targetElementId) {
        console.warn('[useLinkActions] No targetElementId found, skipping action');
        return;
      }

      // Find target element by class name
      const targetSelector = '.' + targetElementId;
      console.log('[useLinkActions] Looking for target element:', targetSelector);
      const targetElement = document.querySelector(targetSelector);

      if (!targetElement) {
        console.warn('[useLinkActions] Target element not found:', targetSelector);
        return;
      }

      console.log('[useLinkActions] Target element found:', targetElement);

      // Parse the CSS to apply
      const newCSSObject = parseCSS(cssCode);
      const filteredCSS = filterWhitelistedCSS(newCSSObject);
      console.log('[useLinkActions] Filtered CSS to apply:', filteredCSS);

      if (toggleBehaviour) {
        // Get current toggle state from ref
        const toggleKey = targetElementId;
        const isToggled = toggleStatesRef.current[toggleKey] || false;
        console.log('[useLinkActions] Current toggle state:', isToggled);

        if (isToggled) {
          console.log('[useLinkActions] Toggle behavior - reverting changes');

          // Revert to original styles
          const originalStyles = targetElement.getAttribute('data-original-styles');
          if (originalStyles) {
            try {
              const originalStylesObj = JSON.parse(originalStyles);
              Object.keys(filteredCSS).forEach(property => {
                if (originalStylesObj.hasOwnProperty(property)) {
                  targetElement.style[property] = originalStylesObj[property];
                } else {
                  targetElement.style[property] = '';
                }
              });
            } catch (err) {
              console.error('[useLinkActions] Failed to parse original styles:', err);
            }
          }

          // Update toggle state to off
          toggleStatesRef.current[toggleKey] = false;
        } else {
          console.log('[useLinkActions] Applying new styles');

          // Store original styles
          const originalStylesObj = {};
          Object.keys(filteredCSS).forEach(property => {
            originalStylesObj[property] = targetElement.style[property] || '';
          });
          targetElement.setAttribute('data-original-styles', JSON.stringify(originalStylesObj));
          console.log('[useLinkActions] Stored original styles:', originalStylesObj);

          // Apply new styles
          Object.keys(filteredCSS).forEach(property => {
            targetElement.style[property] = filteredCSS[property];
          });

          // Update toggle state to on
          toggleStatesRef.current[toggleKey] = true;
        }
      } else {
        // No toggle behavior - just apply styles
        console.log('[useLinkActions] Applying new styles (no toggle)');
        Object.keys(filteredCSS).forEach(property => {
          targetElement.style[property] = filteredCSS[property];
        });
      }
    });
  }, [parseCSS, filterWhitelistedCSS]);

  return {
    handleLinkClickAction
  };
}

export default useLinkActions;






