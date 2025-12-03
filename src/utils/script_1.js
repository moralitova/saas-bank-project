// script-1 - Converted from inline script


        (function() {
            console.log("Form submission script loaded");
            var formsData = [{
                "formId": "page-404-e-21",
                "formClassName": "page-404-e-21",
                "formElements": [{
                    "client_id": "page-404-e-35",
                    "className": "page-404-e-35",
                    "props": {
                        "componentData": {
                            "placeholder": "Do you have any questions?"
                        }
                    },
                    "name": "Input"
                }, {
                    "client_id": "page-404-e-20",
                    "className": "page-404-e-20",
                    "props": {
                        "componentData": {}
                    },
                    "name": "Button"
                }]
            }];
            var mapping = {
                "SpanUUgt": "page-404-e-1",
                "SpanmcTg": "page-404-e-2",
                "SpanQuri": "page-404-e-3",
                "DivtOYU": "page-404-e-4",
                "Div4YKl": "page-404-e-5",
                "Buttonu2G0": "page-404-e-6",
                "SpanyiPk": "page-404-e-7",
                "Section5pY9": "page-404-e-8",
                "SpanHqXA": "page-404-e-9",
                "SpanjQEx": "page-404-e-10",
                "Divu9T5": "page-404-e-11",
                "Divdu4d": "page-404-e-12",
                "SpanuLWJ": "page-404-e-13",
                "SpanG9zO": "page-404-e-14",
                "SpanfUtW": "page-404-e-15",
                "SpanXfbg": "page-404-e-16",
                "Div12r4": "page-404-e-17",
                "DivIy5K": "page-404-e-18",
                "DivrfQE": "page-404-e-19",
                "Buttonkk16": "page-404-e-20",
                "DivsYgC": "page-404-e-21",
                "DivL5B7": "page-404-e-22",
                "ContainerMzH7": "page-404-e-23",
                "Divva2u": "page-404-e-24",
                "SpanDTfb": "page-404-e-25",
                "SpanHtlB": "page-404-e-26",
                "SpanpWRo": "page-404-e-27",
                "HTMLCodeiJIW": "page-404-e-28",
                "HTMLCodejv2i": "page-404-e-29",
                "HTMLCodediuv": "page-404-e-30",
                "HTMLCodelPq5": "page-404-e-31",
                "HTMLCodePYSi": "page-404-e-32",
                "Div7Bs8": "page-404-e-33",
                "Span1ZQx": "page-404-e-34",
                "Inputsfwo": "page-404-e-35",
                "DivSh1y": "page-404-e-36",
                "FontsE3nw": "page-404-e-37",
                "DivQXKI": "page-404-e-38",
                "Span8c3U": "page-404-e-39",
                "FontsmGK4": "page-404-e-40",
                "DivpC89": "page-404-e-41",
                "ButtonJaf2": "page-404-e-42",
                "SpanWRXa": "page-404-e-43",
                "SpanTPKI": "page-404-e-44",
                "SpanENEp": "page-404-e-45",
                "DivJSiE": "page-404-e-46",
                "ContainerxFy4": "page-404-e-47",
                "SpanC4V3": "page-404-e-48"
            };
            var projectId = "692f5253d141a2382294f054";
            var context = "404";
            console.log("Forms detected:", formsData.length);

            // Loader and Toast functions
            var loader = null;

            function showLoader() {
                loader = document.createElement('div');
                loader.style.cssText =
                    'position: fixed; top: 0; left: 0; width: 100%; height: 100%; ' +
                    'background: rgba(0,0,0,0.5); display: flex; justify-content: center; ' +
                    'align-items: center; z-index: 10000;';

                var spinner = document.createElement('div');
                spinner.style.cssText =
                    'width: 40px; height: 40px; border: 4px solid #f3f3f3; ' +
                    'border-top: 4px solid #3498db; border-radius: 50%; ' +
                    'animation: spin 1s linear infinite;';

                var style = document.createElement('style');
                style.textContent = '@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }';
                document.head.appendChild(style);

                loader.appendChild(spinner);
                document.body.appendChild(loader);
            }

            function hideLoader() {
                if (loader && loader.parentNode) {
                    loader.parentNode.removeChild(loader);
                    loader = null;
                }
            }

            function showToast(message, type) {
                var toast = document.createElement('div');
                var bgColor = type === 'success' ? '#059669' : '#dc2626';
                var textColor = type === 'success' ? '#065f46' : '#991b1b';

                toast.style.cssText =
                    'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); ' +
                    'background: white; color: ' + textColor + '; ' +
                    'padding: 20px 30px; border-radius: 8px; z-index: 10001; ' +
                    'box-shadow: 0 4px 20px rgba(0,0,0,0.15); border: 2px solid ' + bgColor + '; ' +
                    'font-size: 16px; font-weight: 500; text-align: center; min-width: 200px;';

                toast.textContent = message;
                document.body.appendChild(toast);

                setTimeout(function() {
                    if (toast.parentNode) {
                        toast.parentNode.removeChild(toast);
                    }
                }, 3000);
            }

            // Step 2: Try to find buttons and attach listeners
            for (var i = 0; i < formsData.length; i++) {
                var formData = formsData[i];
                console.log("Processing form:", formData.formClassName);

                for (var j = 0; j < formData.formElements.length; j++) {
                    var elementData = formData.formElements[j];
                    console.log("Element", j + ":", elementData.name, "class:", elementData.className);

                    if (elementData.name === 'Button') {
                        console.log("Found button, looking for DOM element with class:", elementData.className);
                        var button = document.querySelector('.' + elementData.className);
                        console.log("Button found in DOM:", !!button);

                        if (button) {
                            console.log("Adding click listener to button");
                            button.addEventListener('click', function(event) {
                                console.log("Button clicked!");

                                // Show loader
                                showLoader();

                                // Step 3: Find parent form
                                var parent = event.target.parentElement;
                                while (parent && parent !== document.body) {
                                    console.log("Checking parent:", parent.tagName, "data-component-type:", parent.getAttribute('data-component-type'));
                                    if (parent.getAttribute('data-component-type') === 'form-component-v1') {
                                        console.log("Found parent form:", parent);
                                        break;
                                    }
                                    parent = parent.parentElement;
                                }

                                if (parent && parent.getAttribute('data-component-type') === 'form-component-v1') {
                                    console.log("Success: Parent form found!");

                                    // Step 4: Gather form data
                                    var formElement = parent;
                                    var inputs = formElement.querySelectorAll('input, textarea, select');
                                    console.log("Found", inputs.length, "input elements in form");

                                    // Create reverse mapping to get original clientIds from classNames
                                    var reverseMapping = {};
                                    for (var originalId in mapping) {
                                        reverseMapping[mapping[originalId]] = originalId;
                                    }

                                    var formData = [];
                                    for (var k = 0; k < inputs.length; k++) {
                                        var input = inputs[k];
                                        var value = input.type === 'checkbox' ? input.checked : input.value;
                                        var mappedClassName = input.getAttribute('data-clientid');
                                        var originalClientId = reverseMapping[mappedClassName];
                                        console.log("Input", k + ":", input.type, "value:", value, "mappedClassName:", mappedClassName, "originalClientId:", originalClientId);

                                        formData.push({
                                            clientId: originalClientId,
                                            type: input.type,
                                            value: value
                                        });
                                    }

                                    // Get form's original client ID
                                    var formMappedClassName = formElement.getAttribute('data-clientid');
                                    var formOriginalClientId = reverseMapping[formMappedClassName];
                                    console.log("Form mapped className:", formMappedClassName, "Form original client ID:", formOriginalClientId);

                                    // Construct API URL
                                    var apiUrl = "https://production-api.codedesign.app/guest/database/" + projectId + "/database/" + formOriginalClientId;
                                    console.log("API URL:", apiUrl);

                                    // Step 5: Test API call
                                    console.log("Making API call with data:", formData);
                                    fetch(apiUrl, {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json'
                                            },
                                            body: JSON.stringify({
                                                formData: formData,
                                                formId: formOriginalClientId,
                                                project: projectId,
                                                context: context,
                                                order: false,
                                                orderId: null
                                            })
                                        })
                                        .then(function(response) {
                                            console.log("API response status:", response.status);
                                            hideLoader();

                                            if (response.status === 200 || response.status === 201) {
                                                showToast("Message sent successfully!", "success");
                                            } else {
                                                showToast("Failed to send message. Please try again.", "error");
                                            }
                                            return response.text();
                                        })
                                        .then(function(data) {
                                            console.log("API response data:", data);
                                        })
                                        .catch(function(error) {
                                            console.log("API error:", error);
                                            hideLoader();
                                            showToast("Network error. Please try again.", "error");
                                        });
                                } else {
                                    console.log("Error: No parent form found");
                                }
                            });
                        }
                    }
                }
            }
        })();
    

// Export any available functions or variables
// You may need to manually export specific functions if needed
