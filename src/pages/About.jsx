import React, { useEffect } from 'react'
import { Text, Image, Link, Video, FAIcon } from '../components'
import useLinkActions from '../utils/useLinkActions'
import './About.css'

function About() {
  const { handleLinkClickAction } = useLinkActions();

  useEffect(() => {
    // Component-specific initialization can go here
    console.log('About component mounted');

    // Set up link action event listeners
    console.log('[Link Actions] Setting up event listeners for About');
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
    <div className="about-container">
      <div className="about-e-68">
        <div className="about-e-79">
            <div className="about-e-70" data-link-action="{&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;:{&quot;actionId&quot;:&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;,&quot;titleType&quot;:&quot;onClick&quot;,&quot;actionType&quot;:&quot;onClick&quot;,&quot;selectedUpdateOption&quot;:&quot;showElement&quot;,&quot;targetElementId&quot;:&quot;about-e-78&quot;,&quot;cssCode&quot;:&quot;display:flex;&quot;,&quot;toggleBehaviour&quot;:false}}"> <FAIcon className="fas fa-bars about-e-69" /></div><Text tag="span" className="about-e-80"><Link href="home" target="_self" className="link">
                    <Text tag="p">North Georgia Bank</Text>
                </Link></Text>
            <div className="about-e-78">
                <div className="about-e-73"> <FAIcon className="fas fa-times about-e-72" data-link-action="{" /></div><Text tag="span" className="about-e-71"><Link href="home" target="_self" className="link">
                        <Text tag="p">Home</Text>
                    </Link></Text><Text tag="span" className="about-e-77"><Link href="about" target="_self" className="link">
                        <Text tag="p">About</Text>
                    </Link></Text><Text tag="span" className="about-e-76"><Link href="service" target="_self" className="link">
                        <Text tag="p">Service</Text>
                    </Link></Text><Text tag="span" className="about-e-75"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Contact</Text>
                    </Link></Text><button className="about-e-74"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Start Banking </Text>
                    </Link> </button>
            </div>
        </div>
    </div>
    <div className="about-e-6">
        <div className="about-e-5">
            <div className="about-e-33"> <Text tag="span" className="about-e-34" data-cdhs="right"> <Image src="/assets/asset-697ed6ac" alt="Image" /> </Text>
                <div className="about-e-35"> </div>
            </div>
            <div className="about-e-4"> <Text tag="span" className="about-e-1">
                    <Text tag="p">ABOUT US</Text>
                </Text><Text tag="span" className="about-e-2">
                    <Text tag="p">About </Text>
                </Text><Text tag="span" className="cd-paragraph-clean about-e-7">
                    <Text tag="p">North Georgia Bank is your trusted financial partner. We are committed to providing exceptional service and building lasting relationships with our customers. </Text>
                </Text><button className="about-e-3"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Contact Us</Text>
                    </Link></button></div>
        </div>
    </div>
    <div className="about-e-8">
        <div className="about-e-9"> <Text tag="span" className="about-e-10">
                <Text tag="p">Our Mission</Text>
            </Text><Text tag="span" className="cd-paragraph-clean about-e-11">
                <Text tag="p">Empowering financial futures, together. </Text>
            </Text></div>
    </div>
    <div className="about-e-12">
        <div className="about-e-13">
            <div className="about-e-14"> <Text tag="span" className="about-e-17">
                    <Text tag="p">You </Text>
                </Text><Text tag="span" className="about-e-18">
                    <Text tag="p">Why </Text>
                </Text><Text tag="span" className="cd-paragraph-clean about-e-15">
                    <Text tag="p">Experience banking redefined. </Text>
                </Text>
                <div className="about-e-19">
                    <div className="about-e-20">
                        <div className="about-e-21"> <Text tag="span" className="about-e-22">
                                <Text tag="p">100</Text>
                            </Text></div><Text tag="span" className="about-e-23">
                            <Text tag="p">interest</Text>
                        </Text>
                    </div>
                    <div className="about-e-28">
                        <div className="about-e-29"> <Text tag="span" className="about-e-30">
                                <Text tag="p">2K</Text>
                            </Text></div><Text tag="span" className="about-e-31">
                            <Text tag="p">Happy Clients</Text>
                        </Text>
                    </div>
                    <div className="about-e-24">
                        <div className="about-e-25"> <Text tag="span" className="about-e-26">
                                <Text tag="p">3K</Text>
                            </Text></div><Text tag="span" className="about-e-27">
                            <Text tag="p">Followers</Text>
                        </Text>
                    </div>
                </div><Text tag="span" className="cd-paragraph-clean about-e-16">
                    <Text tag="p">Your goals, our priority. </Text>
                </Text><button className="about-e-32"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Apply Now </Text>
                    </Link> </button>
            </div>
            <div className="about-e-36"> <Text tag="span" className="about-e-37" data-cdhs="left"> <Image src="/assets/asset-42ea5ba0" alt="Image" /> </Text>
                <div className="about-e-38"> </div>
            </div>
        </div>
    </div>
    <div className="about-e-40">
        <div className="container about-e-55">
            <div className="about-e-54"> <Text tag="span" className="about-e-66"><Link href="home" target="_self" className="link">
                        <Text tag="p">North Georgia Bank </Text>
                    </Link> </Text>
                <div className="about-e-53" data-component-type="form-component-v1" data-clientid="about-e-53"> <input className="about-e-67" data-clientid="about-e-67" type="email" placeholder="Do you have any questions?" required={true} pattern="^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$" /><button className="about-e-52" data-clientid="about-e-52"><Link href="contact" target="_self" className="link">
                            <Text tag="p">Contact Us</Text>
                        </Link></button></div>
            </div>
            <div className="about-e-51">
                <div className="about-e-44">
                    <div className="about-e-43"> <Text tag="span" className="cd-paragraph-clean about-e-41">
                            <Text tag="p">Menu</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean about-e-42"><Link href="home" target="_self" className="link">
                                <Text tag="p">Home</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean about-e-59"><Link href="about" target="_self" className="link">
                                <Text tag="p">About</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean about-e-58"><Link href="service" target="_self" className="link">
                                <Text tag="p">Service</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean about-e-57"><Link href="contact" target="_self" className="link">
                                <Text tag="p">Contact</Text>
                            </Link></Text></div>
                </div>
                <div className="about-e-50">
                    <div className="about-e-49"> <Text tag="span" className="cd-paragraph-clean about-e-45">
                            <Text tag="p">Address</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean about-e-48"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">555-123-4567 </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean about-e-47"><Link href="mailto:example@email.com" target="_self" className="link">
                                <Text tag="p">support@northgeorgiabank.com </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean about-e-46"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">123 Main Street, Atlanta, GA 30303 </Text>
                            </Link> </Text></div>
                </div>
            </div>
        </div>
        <div className="about-e-56"> </div>
        <div className="about-e-65">
            <div className="about-e-60"><Link href="https://www.facebook.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M19.254 2C15.312 2 13 4.082 13 8.826V13H8v5h5v12h5V18h4l1-5h-5V9.672C18 7.885 18.583 7 20.26 7H23V2.205C22.526 2.141 21.145 2 19.254 2"></path>
                    </svg></Link></div>
            <div className="about-e-64"><Link href="https://twitter.com/i/flow/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M28 8.559a9.813 9.813 0 0 1-2.828.773a4.94 4.94 0 0 0 2.164-2.723a9.92 9.92 0 0 1-3.125 1.196a4.924 4.924 0 0 0-8.52 3.367c0 .387.043.762.13 1.121A13.957 13.957 0 0 1 5.67 7.148a4.885 4.885 0 0 0-.667 2.477c0 1.707.867 3.215 2.191 4.098a4.895 4.895 0 0 1-2.23-.618v.063a4.922 4.922 0 0 0 3.95 4.828a4.902 4.902 0 0 1-2.224.086a4.932 4.932 0 0 0 4.598 3.422A9.875 9.875 0 0 1 4 23.539a13.924 13.924 0 0 0 7.547 2.215c9.058 0 14.012-7.504 14.012-14.012c0-.21-.008-.426-.016-.637A10.085 10.085 0 0 0 28 8.56z"></path>
                    </svg></Link></div>
            <div className="about-e-63"><Link href="https://www.linkedin.com/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M8.643 4A2.641 2.641 0 0 0 6 6.64C6 8.1 7.183 9.31 8.64 9.31c1.459 0 2.643-1.21 2.643-2.668A2.64 2.64 0 0 0 8.643 4m12.892 7c-2.219 0-3.488 1.16-4.098 2.314h-.064v-2.003H13V26h4.557v-7.271c0-1.916.144-3.768 2.515-3.768c2.337 0 2.371 2.185 2.371 3.889V26H27v-8.068C27 13.984 26.151 11 21.535 11m-15.172.31V26h4.56V11.31z"></path>
                    </svg></Link></div>
            <div className="about-e-62"><Link href="https://www.instagram.com/accounts/login/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M11.469 5C7.918 5 5 7.914 5 11.469v9.062C5 24.082 7.914 27 11.469 27h9.062C24.082 27 27 24.086 27 20.531V11.47C27 7.918 24.086 5 20.531 5zm0 2h9.062A4.463 4.463 0 0 1 25 11.469v9.062A4.463 4.463 0 0 1 20.531 25H11.47A4.463 4.463 0 0 1 7 20.531V11.47A4.463 4.463 0 0 1 11.469 7m10.437 2.188a.902.902 0 0 0-.906.906c0 .504.402.906.906.906a.902.902 0 0 0 .907-.906a.902.902 0 0 0-.907-.906M16 10c-3.3 0-6 2.7-6 6s2.7 6 6 6s6-2.7 6-6s-2.7-6-6-6m0 2c2.223 0 4 1.777 4 4s-1.777 4-4 4s-4-1.777-4-4s1.777-4 4-4"></path>
                    </svg></Link></div>
            <div className="about-e-61"><Link href="https://www.youtube.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M16 6c-3.766 0-7.094.39-9.125.688c-1.68.246-3.035 1.511-3.344 3.187C3.27 11.301 3 13.387 3 16s.27 4.7.531 6.125c.309 1.676 1.664 2.945 3.344 3.188c2.04.296 5.379.687 9.125.687c3.746 0 7.086-.39 9.125-.688c1.68-.242 3.035-1.511 3.344-3.187c.261-1.43.531-3.52.531-6.125s-.266-4.695-.531-6.125c-.309-1.676-1.664-2.941-3.344-3.188C23.094 6.391 19.765 6 16 6m0 2c3.633 0 6.879.371 8.844.656A1.966 1.966 0 0 1 26.5 10.25c.242 1.32.5 3.277.5 5.75c0 2.469-.258 4.43-.5 5.75a1.957 1.957 0 0 1-1.656 1.594C22.87 23.629 19.609 24 16 24c-3.61 0-6.875-.371-8.844-.656A1.962 1.962 0 0 1 5.5 21.75C5.258 20.43 5 18.477 5 16c0-2.48.258-4.43.5-5.75a1.962 1.962 0 0 1 1.656-1.594C9.117 8.371 12.367 8 16 8m-3 2.281V21.72l1.5-.844l7-4L23 16l-1.5-.875l-7-4zm2 3.438L18.969 16L15 18.281z"></path>
                    </svg></Link></div>
        </div>
    </div>
    
    
    
    





    </div>
  )
}

export default About