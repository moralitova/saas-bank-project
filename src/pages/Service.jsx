import React, { useEffect } from 'react'
import { Text, Image, Link, Video, FAIcon } from '../components'
import useLinkActions from '../utils/useLinkActions'
import './Service.css'

function Service() {
  const { handleLinkClickAction } = useLinkActions();

  useEffect(() => {
    // Component-specific initialization can go here
    console.log('Service component mounted');

    // Set up link action event listeners
    console.log('[Link Actions] Setting up event listeners for Service');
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
    <div className="service-container">
      <div className="service-e-76">
        <div className="service-e-87">
            <div className="service-e-78" data-link-action="{&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;:{&quot;actionId&quot;:&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;,&quot;titleType&quot;:&quot;onClick&quot;,&quot;actionType&quot;:&quot;onClick&quot;,&quot;selectedUpdateOption&quot;:&quot;showElement&quot;,&quot;targetElementId&quot;:&quot;service-e-86&quot;,&quot;cssCode&quot;:&quot;display:flex;&quot;,&quot;toggleBehaviour&quot;:false}}"> <FAIcon className="fas fa-bars service-e-77" /></div><Text tag="span" className="service-e-88"><Link href="home" target="_self" className="link">
                    <Text tag="p">North Georgia Bank</Text>
                </Link></Text>
            <div className="service-e-86">
                <div className="service-e-81"> <FAIcon className="fas fa-times service-e-80" data-link-action="{" /></div><Text tag="span" className="service-e-79"><Link href="home" target="_self" className="link">
                        <Text tag="p">Home</Text>
                    </Link></Text><Text tag="span" className="service-e-85"><Link href="about" target="_self" className="link">
                        <Text tag="p">About</Text>
                    </Link></Text><Text tag="span" className="service-e-84"><Link href="service" target="_self" className="link">
                        <Text tag="p">Service</Text>
                    </Link></Text><Text tag="span" className="service-e-83"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Contact</Text>
                    </Link></Text><button className="service-e-82"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Start Banking </Text>
                    </Link> </button>
            </div>
        </div>
    </div>
    <div className="service-e-1">
        <div className="service-e-2"> <Text tag="span" className="service-e-3">
                <Text tag="p">Financial Solutions </Text>
            </Text><Text tag="span" className="service-e-4">
                <Text tag="p">Our Banking Services </Text>
            </Text></div>
        <div className="service-e-6">
            <div className="service-e-7">
                <div className="service-e-8" data-cdhs="right">
                    <div className="service-e-14"> </div>
                    <div className="service-e-9">
                        <div className="service-e-10"> <FAIcon className="fas fa-dollar-sign service-e-13" /><Text tag="span" className="service-e-11">
                                <Text tag="p">Checking Accounts </Text>
                            </Text><Text tag="span" className="cd-paragraph-clean service-e-12">
                                <Text tag="p">Manage your finances with ease. Open a checking account today for secure and convenient banking solutions. </Text>
                            </Text></div>
                    </div>
                </div>
                <div className="service-e-15" data-cdhs="up">
                    <div className="service-e-16">
                        <div className="service-e-17"> <FAIcon className="fas fa-file-code service-e-20" /><Text tag="span" className="service-e-18">
                                <Text tag="p">Savings Accounts </Text>
                            </Text><Text tag="span" className="cd-paragraph-clean service-e-19">
                                <Text tag="p">Start saving for your future goals. Explore our savings accounts with competitive interest rates and flexible options. </Text>
                            </Text></div>
                        <div className="service-e-21"> </div>
                    </div>
                </div>
                <div className="service-e-22" data-cdhs="left">
                    <div className="service-e-23">
                        <div className="service-e-24"> <FAIcon className="fas fa-arrows-alt service-e-27" /><Text tag="span" className="service-e-25">
                                <Text tag="p">Credit Cards </Text>
                            </Text><Text tag="span" className="cd-paragraph-clean service-e-26">
                                <Text tag="p">Find the perfect credit card to fit your lifestyle. Earn rewards and enjoy exclusive benefits with NGB. </Text>
                            </Text></div>
                        <div className="service-e-28"> </div>
                    </div>
                </div>
            </div>
            <div className="service-e-29">
                <div className="service-e-30" data-cdhs="right">
                    <div className="service-e-31"> <FAIcon className="fas fa-ruler-combined service-e-34" /><Text tag="span" className="service-e-32">
                            <Text tag="p">Home Loans </Text>
                        </Text><Text tag="span" className="cd-paragraph-clean service-e-33">
                            <Text tag="p">Your dream home is within reach. Explore our home loan options and find the perfect mortgage for you. </Text>
                        </Text></div>
                    <div className="service-e-35"> </div>
                </div>
                <div className="service-e-36" data-cdhs="up">
                    <div className="service-e-37"> <FAIcon className="fab fa-facebook-messenger service-e-40" /><Text tag="span" className="service-e-38">
                            <Text tag="p">Auto Loans </Text>
                        </Text><Text tag="span" className="cd-paragraph-clean service-e-39">
                            <Text tag="p">Get behind the wheel with our affordable auto loans. Drive away in your dream car today with NGB. </Text>
                        </Text></div>
                    <div className="service-e-41"> </div>
                </div>
                <div className="service-e-42" data-cdhs="left">
                    <div className="service-e-43"> <FAIcon className="fas fa-atlas service-e-46" /><Text tag="span" className="service-e-44">
                            <Text tag="p">Investments Services </Text>
                        </Text><Text tag="span" className="cd-paragraph-clean service-e-45">
                            <Text tag="p">Secure your financial future with our investment services. Grow your wealth with expert guidance and diverse investment options. </Text>
                        </Text></div>
                    <div className="service-e-47"> </div>
                </div>
            </div>
        </div>
    </div>
    <div className="service-e-48">
        <div className="container service-e-63">
            <div className="service-e-62"> <Text tag="span" className="service-e-74"><Link href="home" target="_self" className="link">
                        <Text tag="p">North Georgia Bank </Text>
                    </Link> </Text>
                <div className="service-e-61" data-component-type="form-component-v1" data-clientid="service-e-61"> <input className="service-e-75" data-clientid="service-e-75" type="email" placeholder="Do you have any questions?" required={true} pattern="^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$" /><button className="service-e-60" data-clientid="service-e-60"><Link href="contact" target="_self" className="link">
                            <Text tag="p">Contact Us</Text>
                        </Link></button></div>
            </div>
            <div className="service-e-59">
                <div className="service-e-52">
                    <div className="service-e-51"> <Text tag="span" className="cd-paragraph-clean service-e-49">
                            <Text tag="p">Menu</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean service-e-50"><Link href="home" target="_self" className="link">
                                <Text tag="p">Home</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean service-e-67"><Link href="about" target="_self" className="link">
                                <Text tag="p">About</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean service-e-66"><Link href="service" target="_self" className="link">
                                <Text tag="p">Service</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean service-e-65"><Link href="contact" target="_self" className="link">
                                <Text tag="p">Contact</Text>
                            </Link></Text></div>
                </div>
                <div className="service-e-58">
                    <div className="service-e-57"> <Text tag="span" className="cd-paragraph-clean service-e-53">
                            <Text tag="p">Address</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean service-e-56"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">555-123-4567 </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean service-e-55"><Link href="mailto:example@email.com" target="_self" className="link">
                                <Text tag="p">support@northgeorgiabank.com </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean service-e-54"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">123 Main Street, Atlanta, GA 30303 </Text>
                            </Link> </Text></div>
                </div>
            </div>
        </div>
        <div className="service-e-64"> </div>
        <div className="service-e-73">
            <div className="service-e-68"><Link href="https://www.facebook.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M19.254 2C15.312 2 13 4.082 13 8.826V13H8v5h5v12h5V18h4l1-5h-5V9.672C18 7.885 18.583 7 20.26 7H23V2.205C22.526 2.141 21.145 2 19.254 2"></path>
                    </svg></Link></div>
            <div className="service-e-72"><Link href="https://twitter.com/i/flow/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M28 8.559a9.813 9.813 0 0 1-2.828.773a4.94 4.94 0 0 0 2.164-2.723a9.92 9.92 0 0 1-3.125 1.196a4.924 4.924 0 0 0-8.52 3.367c0 .387.043.762.13 1.121A13.957 13.957 0 0 1 5.67 7.148a4.885 4.885 0 0 0-.667 2.477c0 1.707.867 3.215 2.191 4.098a4.895 4.895 0 0 1-2.23-.618v.063a4.922 4.922 0 0 0 3.95 4.828a4.902 4.902 0 0 1-2.224.086a4.932 4.932 0 0 0 4.598 3.422A9.875 9.875 0 0 1 4 23.539a13.924 13.924 0 0 0 7.547 2.215c9.058 0 14.012-7.504 14.012-14.012c0-.21-.008-.426-.016-.637A10.085 10.085 0 0 0 28 8.56z"></path>
                    </svg></Link></div>
            <div className="service-e-71"><Link href="https://www.linkedin.com/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M8.643 4A2.641 2.641 0 0 0 6 6.64C6 8.1 7.183 9.31 8.64 9.31c1.459 0 2.643-1.21 2.643-2.668A2.64 2.64 0 0 0 8.643 4m12.892 7c-2.219 0-3.488 1.16-4.098 2.314h-.064v-2.003H13V26h4.557v-7.271c0-1.916.144-3.768 2.515-3.768c2.337 0 2.371 2.185 2.371 3.889V26H27v-8.068C27 13.984 26.151 11 21.535 11m-15.172.31V26h4.56V11.31z"></path>
                    </svg></Link></div>
            <div className="service-e-70"><Link href="https://www.instagram.com/accounts/login/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M11.469 5C7.918 5 5 7.914 5 11.469v9.062C5 24.082 7.914 27 11.469 27h9.062C24.082 27 27 24.086 27 20.531V11.47C27 7.918 24.086 5 20.531 5zm0 2h9.062A4.463 4.463 0 0 1 25 11.469v9.062A4.463 4.463 0 0 1 20.531 25H11.47A4.463 4.463 0 0 1 7 20.531V11.47A4.463 4.463 0 0 1 11.469 7m10.437 2.188a.902.902 0 0 0-.906.906c0 .504.402.906.906.906a.902.902 0 0 0 .907-.906a.902.902 0 0 0-.907-.906M16 10c-3.3 0-6 2.7-6 6s2.7 6 6 6s6-2.7 6-6s-2.7-6-6-6m0 2c2.223 0 4 1.777 4 4s-1.777 4-4 4s-4-1.777-4-4s1.777-4 4-4"></path>
                    </svg></Link></div>
            <div className="service-e-69"><Link href="https://www.youtube.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M16 6c-3.766 0-7.094.39-9.125.688c-1.68.246-3.035 1.511-3.344 3.187C3.27 11.301 3 13.387 3 16s.27 4.7.531 6.125c.309 1.676 1.664 2.945 3.344 3.188c2.04.296 5.379.687 9.125.687c3.746 0 7.086-.39 9.125-.688c1.68-.242 3.035-1.511 3.344-3.187c.261-1.43.531-3.52.531-6.125s-.266-4.695-.531-6.125c-.309-1.676-1.664-2.941-3.344-3.188C23.094 6.391 19.765 6 16 6m0 2c3.633 0 6.879.371 8.844.656A1.966 1.966 0 0 1 26.5 10.25c.242 1.32.5 3.277.5 5.75c0 2.469-.258 4.43-.5 5.75a1.957 1.957 0 0 1-1.656 1.594C22.87 23.629 19.609 24 16 24c-3.61 0-6.875-.371-8.844-.656A1.962 1.962 0 0 1 5.5 21.75C5.258 20.43 5 18.477 5 16c0-2.48.258-4.43.5-5.75a1.962 1.962 0 0 1 1.656-1.594C9.117 8.371 12.367 8 16 8m-3 2.281V21.72l1.5-.844l7-4L23 16l-1.5-.875l-7-4zm2 3.438L18.969 16L15 18.281z"></path>
                    </svg></Link></div>
        </div>
    </div>
    
    
    
    





    </div>
  )
}

export default Service