import React, { useEffect } from 'react'
import { Text, Image, Link, Video, FAIcon } from '../components'
import useLinkActions from '../utils/useLinkActions'
import './Privacypolicy.css'

function Privacypolicy() {
  const { handleLinkClickAction } = useLinkActions();

  useEffect(() => {
    // Component-specific initialization can go here
    console.log('Privacypolicy component mounted');

    // Set up link action event listeners
    console.log('[Link Actions] Setting up event listeners for Privacypolicy');
    const elementsWithActions = document.querySelectorAll('[data-link-action]');
    console.log('[Link Actions] Found elements with data-link-action:', elementsWithActions.length);

    elementsWithActions.forEach((element, index) => {
      const actionData = element.getAttribute('data-link-action');
      console.log(`[Link Actions] Element ${index}: class=${element.className}, hasAttribute=${!!actionData}`);

      if (actionData) {
        try {
          const parsedData = JSON.parse(actionData);
          console.log(`[Link Actions] Parsed action data for element ${index}:`, parsedData);

          element.addEventListener('click', (e) => {
            console.log('[Link Actions] Click detected on element:', element.className);
            handleLinkClickAction(parsedData, e);
          });
        } catch (err) {
          console.error('[Link Actions] Failed to parse action data:', err);
        }
      }
    });
  }, []);

  return (
    <div className="privacypolicy-container">
      <div className="privacypolicy-e-98">
        <div className="privacypolicy-e-109">
            <div className="privacypolicy-e-100" data-link-action="{&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;:{&quot;actionId&quot;:&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;,&quot;titleType&quot;:&quot;onClick&quot;,&quot;actionType&quot;:&quot;onClick&quot;,&quot;selectedUpdateOption&quot;:&quot;showElement&quot;,&quot;targetElementId&quot;:&quot;privacypolicy-e-108&quot;,&quot;cssCode&quot;:&quot;display:flex;&quot;,&quot;toggleBehaviour&quot;:false}}"> <FAIcon className="fas fa-bars privacypolicy-e-99" /></div><Text tag="span" className="privacypolicy-e-110"><Link href="home" target="_self" className="link">
                    <Text tag="p">North Georgia Bank</Text>
                </Link></Text>
            <div className="privacypolicy-e-108">
                <div className="privacypolicy-e-103"> <FAIcon className="fas fa-times privacypolicy-e-102" data-link-action="{" /></div><Text tag="span" className="privacypolicy-e-101"><Link href="home" target="_self" className="link">
                        <Text tag="p">Home</Text>
                    </Link></Text><Text tag="span" className="privacypolicy-e-107"><Link href="about" target="_self" className="link">
                        <Text tag="p">About</Text>
                    </Link></Text><Text tag="span" className="privacypolicy-e-106"><Link href="service" target="_self" className="link">
                        <Text tag="p">Service</Text>
                    </Link></Text><Text tag="span" className="privacypolicy-e-105"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Contact</Text>
                    </Link></Text><button className="privacypolicy-e-104"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Start Banking </Text>
                    </Link> </button>
            </div>
        </div>
    </div>
    <div className="privacypolicy-e-1">
        <div className="privacypolicy-e-2"> <Text tag="span" className="privacypolicy-e-3">
                <Text tag="p">Privacy Policy</Text>
            </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-4">
                <Text tag="p">North Georgia Bank, our privacy of our users. This privacy policy describes the types of information we collect and how we use it when you access or use our website, mobile application (if applicable), and related services (collectively, the "service"). </Text>
            </Text>
            <div className="privacypolicy-e-7"> <Text tag="span" className="privacypolicy-e-9">
                    <Text tag="p">1. Information We Collect</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-8">
                    <Text tag="p">We collect several types of information, depending on how you interact with the Service:</Text>
                </Text>
                <div className="privacypolicy-e-10"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-11">
                        <Text tag="p">* <strong>Personal Information</strong>: This may include information that can be used to identify you directly, such as: </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-12">
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>a) Name </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>b) Email address </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>c) Phone number </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>d) Billing address </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>e) Shipping address </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>f) Generic information (collected only with your explicit consent) </strong></Text>
                    </Text></div>
                <div className="privacypolicy-e-13"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-14">
                        <Text tag="p">* <strong>Non-Personal Information: This may include information that cannot be used to identify you directly, such as:  </strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-15">
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>a) Device information (e.g., IP address, browser type, operating system) </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>b) Usage data (e.g., pages viewed, search queries, time spent on the Service) </strong></Text>
                        <Text tag="p"><br /></Text>
                        <Text tag="p"><strong>c) Demographic information (e.g., age, gender, location) </strong></Text>
                    </Text></div>
            </div>
            <div className="privacypolicy-e-16"> <Text tag="span" className="privacypolicy-e-18">
                    <Text tag="p">2. How We Collect Information </Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-17">
                    <Text tag="p">We collect information through various methods when you use the Service: </Text>
                </Text>
                <div className="privacypolicy-e-19"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-20">
                        <Text tag="p">* <strong>Directly from you: </strong>You may provide us with personal information when you create an account, purchase a product, subscribe to a service, or contact us for support. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-21">
                        <Text tag="p">* <strong>Automatically: </strong>We collect non-personal information through cookies and other tracking technologies. You can find more information about cookies in Section 7 below. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-22">
                        <Text tag="p">* <strong>Third-Party Sources: </strong>We may collect information from third-party sources, such as public databases or social media platforms, but only with your consent. </Text>
                    </Text></div>
            </div>
            <div className="privacypolicy-e-23"> <Text tag="span" className="privacypolicy-e-25">
                    <Text tag="p">3. How We Use Your Information </Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-24">
                    <Text tag="p">We use the information we collect for various purposes, including:</Text>
                </Text>
                <div className="privacypolicy-e-26"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-27">
                        <Text tag="p">* <strong>To process your orders and transactions </strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-28">
                        <Text tag="p">* <strong>To personalize your experience on the Service </strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-29">
                        <Text tag="p">* <strong>To send you marketing communications (with your consent)</strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-30">
                        <Text tag="p">* <strong>To respond to your inquiries and requests </strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-31">
                        <Text tag="p">* <strong>To improve the Service  </strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-32">
                        <Text tag="p">* To<strong> comply with legal and regulatory obligations </strong></Text>
                    </Text></div>
            </div>
            <div className="privacypolicy-e-33"> <Text tag="span" className="privacypolicy-e-35">
                    <Text tag="p">4. Legal Basis for Processing</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-34">
                    <Text tag="p">We process your information based on the following legal grounds: </Text>
                </Text>
                <div className="privacypolicy-e-36"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-37">
                        <Text tag="p">* <strong>Consent: </strong>We will obtain your explicit consent before processing your personal information for marketing purposes or collecting sensitive information. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-38">
                        <Text tag="p">* <strong>Contract: We may process your information to fulfill our contractual obligations to you, such as processing your order. </strong></Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-39">
                        <Text tag="p">* <strong>Legitimate Interest: </strong>We may process your information for our legitimate interests, such as improving the Service or preventing fraud. We will always balance our legitimate interests against your privacy rights. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-40">
                        <Text tag="p">* <strong>Legal Obligation: </strong>We may be required to process your information to comply with legal or regulatory requirements. </Text>
                    </Text></div>
            </div>
            <div className="privacypolicy-e-41"> <Text tag="span" className="privacypolicy-e-43">
                    <Text tag="p">5. Your Data Rights </Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-42">
                    <Text tag="p">You have certain rights regarding your personal information under applicable data privacy laws. These rights may include: </Text>
                </Text>
                <div className="privacypolicy-e-44"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-45">
                        <Text tag="p">* <strong>Right to Access: </strong>You have the right to request access to the personal information we hold about you</Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-46">
                        <Text tag="p">* <strong>Right to Rectification: </strong>You have the right to request that we correct any inaccurate or incomplete personal information we hold about you.</Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-47">
                        <Text tag="p">* <strong>Right to Erasure: </strong>You have the right to request that we erase your personal information.</Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-48">
                        <Text tag="p">* <strong>Right to Restrict Processing: </strong>You have the right to request that we restrict the processing of your personal information. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-49">
                        <Text tag="p">* <strong>Right to Data Portability: </strong>You have the right to request that we transfer your personal information to another controller. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-50">
                        <Text tag="p">* <strong>Right to Object: </strong>You have the right to object to the processing of your personal information. </Text>
                    </Text></div>
            </div>
            <div className="privacypolicy-e-5"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-6">
                    <Text tag="p">To exercise any of these rights, please contact us using the information provided in Section 10 below. </Text>
                </Text></div>
            <div className="privacypolicy-e-51"> <Text tag="span" className="privacypolicy-e-53">
                    <Text tag="p">6. Data Retention</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-52">
                    <Text tag="p">We will retain your personal information for as long as necessary to fulfill the purposes for which it was collected and to comply with our legal and regulatory obligations. We will then delete your personal information in a secure manner.</Text>
                </Text></div>
            <div className="privacypolicy-e-54"> <Text tag="span" className="privacypolicy-e-56">
                    <Text tag="p">7. Cookies and Other Tracking Technologies </Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-55">
                    <Text tag="p">We may use cookies and other tracking technologies to collect information about your activity on the Service. Cookies are small data files that are stored on your device when you visit a website. They allow us to track your preferences and activity over time. </Text>
                    <Text tag="p">You can choose to disable cookies through your browser settings. However, please note that disabling cookies may limit your ability to use certain features of the Service. </Text>
                </Text></div>
            <div className="privacypolicy-e-57"> <Text tag="span" className="privacypolicy-e-59">
                    <Text tag="p">8. Security</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-58">
                    <Text tag="p">We take reasonable steps to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, no website or internet transmission is completely secure. We cannot guarantee the security of your information. </Text>
                </Text></div>
            <div className="privacypolicy-e-60"> <Text tag="span" className="privacypolicy-e-62">
                    <Text tag="p">9. Children's Privacy</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-61">
                    <Text tag="p">Our Service is not directed to children under the age of 13. We do not knowingly collect personal information from children under the age of 13. </Text>
                    <Text tag="p">If you are a parent or guardian and you believe your child under 13 has provided us with personal information, please contact us using the information provided in Section 10 below. We will delete the information from our systems. </Text>
                </Text></div>
            <div className="privacypolicy-e-63"> <Text tag="span" className="privacypolicy-e-65">
                    <Text tag="p">10. Contact us</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-64">
                    <Text tag="p">If you have any questions about this privacy policy, please contact us:

                        By email: privacy@northgeorgiabank.com

                        By mail: 770-555-1212 </Text>
                </Text></div>
            <div className="privacypolicy-e-66"> <Text tag="span" className="privacypolicy-e-68">
                    <Text tag="p">11. Changes to this privacy policy</Text>
                </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-67">
                    <Text tag="p">We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on the Service. You are advised to review this Privacy Policy periodically for any changes. </Text>
                </Text></div>
        </div>
    </div>
    <div className="privacypolicy-e-70">
        <div className="container privacypolicy-e-85">
            <div className="privacypolicy-e-84"> <Text tag="span" className="privacypolicy-e-96"><Link href="home" target="_self" className="link">
                        <Text tag="p">North Georgia Bank </Text>
                    </Link> </Text>
                <div className="privacypolicy-e-83" data-component-type="form-component-v1" data-clientid="privacypolicy-e-83"> <input className="privacypolicy-e-97" data-clientid="privacypolicy-e-97" type="email" placeholder="Do you have any questions?" required={true} pattern="^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$" /><button className="privacypolicy-e-82" data-clientid="privacypolicy-e-82"><Link href="contact" target="_self" className="link">
                            <Text tag="p">Contact Us</Text>
                        </Link></button></div>
            </div>
            <div className="privacypolicy-e-81">
                <div className="privacypolicy-e-74">
                    <div className="privacypolicy-e-73"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-71">
                            <Text tag="p">Menu</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-72"><Link href="home" target="_self" className="link">
                                <Text tag="p">Home</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-89"><Link href="about" target="_self" className="link">
                                <Text tag="p">About</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-88"><Link href="service" target="_self" className="link">
                                <Text tag="p">Service</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-87"><Link href="contact" target="_self" className="link">
                                <Text tag="p">Contact</Text>
                            </Link></Text></div>
                </div>
                <div className="privacypolicy-e-80">
                    <div className="privacypolicy-e-79"> <Text tag="span" className="cd-paragraph-clean privacypolicy-e-75">
                            <Text tag="p">Address</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-78"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">555-123-4567 </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-77"><Link href="mailto:example@email.com" target="_self" className="link">
                                <Text tag="p">support@northgeorgiabank.com </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean privacypolicy-e-76"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">123 Main Street, Atlanta, GA 30303 </Text>
                            </Link> </Text></div>
                </div>
            </div>
        </div>
        <div className="privacypolicy-e-86"> </div>
        <div className="privacypolicy-e-95">
            <div className="privacypolicy-e-90"><Link href="https://www.facebook.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M19.254 2C15.312 2 13 4.082 13 8.826V13H8v5h5v12h5V18h4l1-5h-5V9.672C18 7.885 18.583 7 20.26 7H23V2.205C22.526 2.141 21.145 2 19.254 2"></path>
                    </svg></Link></div>
            <div className="privacypolicy-e-94"><Link href="https://twitter.com/i/flow/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M28 8.559a9.813 9.813 0 0 1-2.828.773a4.94 4.94 0 0 0 2.164-2.723a9.92 9.92 0 0 1-3.125 1.196a4.924 4.924 0 0 0-8.52 3.367c0 .387.043.762.13 1.121A13.957 13.957 0 0 1 5.67 7.148a4.885 4.885 0 0 0-.667 2.477c0 1.707.867 3.215 2.191 4.098a4.895 4.895 0 0 1-2.23-.618v.063a4.922 4.922 0 0 0 3.95 4.828a4.902 4.902 0 0 1-2.224.086a4.932 4.932 0 0 0 4.598 3.422A9.875 9.875 0 0 1 4 23.539a13.924 13.924 0 0 0 7.547 2.215c9.058 0 14.012-7.504 14.012-14.012c0-.21-.008-.426-.016-.637A10.085 10.085 0 0 0 28 8.56z"></path>
                    </svg></Link></div>
            <div className="privacypolicy-e-93"><Link href="https://www.linkedin.com/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M8.643 4A2.641 2.641 0 0 0 6 6.64C6 8.1 7.183 9.31 8.64 9.31c1.459 0 2.643-1.21 2.643-2.668A2.64 2.64 0 0 0 8.643 4m12.892 7c-2.219 0-3.488 1.16-4.098 2.314h-.064v-2.003H13V26h4.557v-7.271c0-1.916.144-3.768 2.515-3.768c2.337 0 2.371 2.185 2.371 3.889V26H27v-8.068C27 13.984 26.151 11 21.535 11m-15.172.31V26h4.56V11.31z"></path>
                    </svg></Link></div>
            <div className="privacypolicy-e-92"><Link href="https://www.instagram.com/accounts/login/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M11.469 5C7.918 5 5 7.914 5 11.469v9.062C5 24.082 7.914 27 11.469 27h9.062C24.082 27 27 24.086 27 20.531V11.47C27 7.918 24.086 5 20.531 5zm0 2h9.062A4.463 4.463 0 0 1 25 11.469v9.062A4.463 4.463 0 0 1 20.531 25H11.47A4.463 4.463 0 0 1 7 20.531V11.47A4.463 4.463 0 0 1 11.469 7m10.437 2.188a.902.902 0 0 0-.906.906c0 .504.402.906.906.906a.902.902 0 0 0 .907-.906a.902.902 0 0 0-.907-.906M16 10c-3.3 0-6 2.7-6 6s2.7 6 6 6s6-2.7 6-6s-2.7-6-6-6m0 2c2.223 0 4 1.777 4 4s-1.777 4-4 4s-4-1.777-4-4s1.777-4 4-4"></path>
                    </svg></Link></div>
            <div className="privacypolicy-e-91"><Link href="https://www.youtube.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M16 6c-3.766 0-7.094.39-9.125.688c-1.68.246-3.035 1.511-3.344 3.187C3.27 11.301 3 13.387 3 16s.27 4.7.531 6.125c.309 1.676 1.664 2.945 3.344 3.188c2.04.296 5.379.687 9.125.687c3.746 0 7.086-.39 9.125-.688c1.68-.242 3.035-1.511 3.344-3.187c.261-1.43.531-3.52.531-6.125s-.266-4.695-.531-6.125c-.309-1.676-1.664-2.941-3.344-3.188C23.094 6.391 19.765 6 16 6m0 2c3.633 0 6.879.371 8.844.656A1.966 1.966 0 0 1 26.5 10.25c.242 1.32.5 3.277.5 5.75c0 2.469-.258 4.43-.5 5.75a1.957 1.957 0 0 1-1.656 1.594C22.87 23.629 19.609 24 16 24c-3.61 0-6.875-.371-8.844-.656A1.962 1.962 0 0 1 5.5 21.75C5.258 20.43 5 18.477 5 16c0-2.48.258-4.43.5-5.75a1.962 1.962 0 0 1 1.656-1.594C9.117 8.371 12.367 8 16 8m-3 2.281V21.72l1.5-.844l7-4L23 16l-1.5-.875l-7-4zm2 3.438L18.969 16L15 18.281z"></path>
                    </svg></Link></div>
        </div>
    </div>
    
    
    
    





    </div>
  )
}

export default Privacypolicy