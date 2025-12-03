import React, { useEffect } from 'react'
import { Text, Image, Link, Video, FAIcon } from '../components'
import useLinkActions from '../utils/useLinkActions'
import './Home.css'

function Home() {
  const { handleLinkClickAction } = useLinkActions();

  useEffect(() => {
    // Component-specific initialization can go here
    console.log('Home component mounted');

    // Set up link action event listeners
    console.log('[Link Actions] Setting up event listeners for Home');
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
    <div className="home-container">
      <div className="home-e-287">
        <div className="home-e-298">
            <div className="home-e-289" data-link-action="{&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;:{&quot;actionId&quot;:&quot;action-c97c5144-2813-40a2-935b-3a75f1db91e9&quot;,&quot;titleType&quot;:&quot;onClick&quot;,&quot;actionType&quot;:&quot;onClick&quot;,&quot;selectedUpdateOption&quot;:&quot;showElement&quot;,&quot;targetElementId&quot;:&quot;home-e-297&quot;,&quot;cssCode&quot;:&quot;display:flex;&quot;,&quot;toggleBehaviour&quot;:false}}"> <FAIcon className="fas fa-bars home-e-288" /></div><Text tag="span" className="home-e-299"><Link href="home" target="_self" className="link">
                    <Text tag="p">North Georgia Bank</Text>
                </Link></Text>
            <div className="home-e-297">
                <div className="home-e-292"> <FAIcon className="fas fa-times home-e-291" data-link-action="{" /></div><Text tag="span" className="home-e-290"><Link href="home" target="_self" className="link">
                        <Text tag="p">Home</Text>
                    </Link></Text><Text tag="span" className="home-e-296"><Link href="about" target="_self" className="link">
                        <Text tag="p">About</Text>
                    </Link></Text><Text tag="span" className="home-e-295"><Link href="service" target="_self" className="link">
                        <Text tag="p">Service</Text>
                    </Link></Text><Text tag="span" className="home-e-294"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Contact</Text>
                    </Link></Text><button className="home-e-293"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Start Banking </Text>
                    </Link> </button>
            </div>
        </div>
    </div>
    <div className="home-e-222"> <Text tag="span" className="home-e-223"> <Video src="https://assets-v2.codedesign.ai/storage/v1/object/public/65cdaed04368f67150903ffd_9f7cb9ae/asset-af797faf" poster="https://assets-v2.codedesign.ai/storage/v1/object/public/65cdaed04368f67150903ffd_9f7cb9ae/_video-thumbnails/asset-af797faf-thumb" controls={true} autoplay={true} loop={true} muted={true} /></Text>
        <div className="home-e-224">
            <div className="home-e-237"> </div>
            <div className="home-e-3">
                <div className="home-e-2"> <Text tag="span" className="home-e-1">
                        <Text tag="p">Bank anywhere, anytime. Securely. </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean home-e-4">
                        <Text tag="p">Secure banking from your phone or computer, 24/7. Experience seamless financial management with North Georgia Bank. </Text>
                    </Text><button className="home-e-182"><Link href="contact" target="_self" className="link">
                            <Text tag="p">Open Account </Text>
                        </Link> </button></div>
            </div>
        </div>
    </div>
    <div className="home-e-9">
        <div className="home-e-8">
            <div className="home-e-6"> <Text tag="span" className="home-e-5" data-cdhs="right"> <Image src="/assets/asset-47c26ecf" alt="Image" /> </Text>
                <div className="home-e-225"> </div>
            </div>
            <div className="home-e-7" data-cdhs="left"> <Text tag="span" className="home-e-18">
                    <Text tag="p">Our Mission </Text>
                </Text><Text tag="span" className="home-e-19">
                    <Text tag="p">About Us </Text>
                </Text><Text tag="span" className="cd-paragraph-clean home-e-10">
                    <Text tag="p">North Georgia Bank is committed to providing secure, reliable, and convenient banking solutions for our community. </Text>
                </Text>
                <div className="home-e-191">
                    <div className="home-e-186"> <FAIcon className="fas fa-user home-e-193" />
                        <div className="home-e-185"> <Text tag="span" className="home-e-183">
                                <Text tag="p">100+ </Text>
                            </Text><Text tag="span" className="home-e-184">
                                <Text tag="p">Years </Text>
                            </Text></div>
                    </div>
                    <div className="home-e-190"> <FAIcon className="fas fa-users-cog home-e-194" />
                        <div className="home-e-189"> <Text tag="span" className="home-e-187">
                                <Text tag="p">50K+ </Text>
                            </Text><Text tag="span" className="home-e-188">
                                <Text tag="p">Happy Clients </Text>
                            </Text></div>
                    </div>
                </div><Text tag="span" className="cd-paragraph-clean home-e-13">
                    <Text tag="p">We prioritize your financial well-being and strive to exceed your expectations. </Text>
                </Text><button className="home-e-181"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Open Account </Text>
                    </Link> </button>
            </div>
        </div>
    </div>
    <div className="home-e-14">
        <div className="home-e-17"> <Text tag="span" className="home-e-11">
                <Text tag="p">Explore Our Comprehensive Services </Text>
            </Text><Text tag="span" className="home-e-20">
                <Text tag="p">Banking Made Easy </Text>
            </Text></div>
        <div className="home-e-15">
            <div className="home-e-16" data-cdhs="right">
                <div className="home-e-228"> </div>
                <div className="home-e-26">
                    <div className="home-e-227"> <FAIcon className="fas fa-dollar-sign home-e-195" /><Text tag="span" className="home-e-12">
                            <Text tag="p">Checking Accounts </Text>
                        </Text><Text tag="span" className="cd-paragraph-clean home-e-21">
                            <Text tag="p">Manage your finances effortlessly with our range of checking account options tailored to your needs. </Text>
                        </Text></div>
                </div>
            </div>
            <div className="home-e-28" data-cdhs="up">
                <div className="home-e-27">
                    <div className="home-e-229"> <FAIcon className="fas fa-file-code home-e-196" /><Text tag="span" className="home-e-24">
                            <Text tag="p">Savings & CDs </Text>
                        </Text><Text tag="span" className="cd-paragraph-clean home-e-25">
                            <Text tag="p">Grow your savings securely with our high-yield savings accounts and certificates of deposit (CDs). </Text>
                        </Text></div>
                    <div className="home-e-230"> </div>
                </div>
            </div>
            <div className="home-e-30" data-cdhs="left">
                <div className="home-e-29">
                    <div className="home-e-231"> <FAIcon className="fas fa-arrows-alt home-e-197" /><Text tag="span" className="home-e-22">
                            <Text tag="p">Credit Cards </Text>
                        </Text><Text tag="span" className="cd-paragraph-clean home-e-23">
                            <Text tag="p">Unlock exclusive rewards and benefits with our range of credit cards designed to suit your lifestyle. </Text>
                        </Text></div>
                    <div className="home-e-232"> </div>
                </div>
            </div>
        </div>
        <div className="home-e-43">
            <div className="home-e-34" data-cdhs="right">
                <div className="home-e-233"> <FAIcon className="fas fa-ruler-combined home-e-198" /><Text tag="span" className="home-e-32">
                        <Text tag="p">Home Loans </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean home-e-33">
                        <Text tag="p">Find the perfect mortgage solution with our competitive rates and flexible terms for your dream home. </Text>
                    </Text></div>
                <div className="home-e-234"> </div>
            </div>
            <div className="home-e-38" data-cdhs="up">
                <div className="home-e-37"> <FAIcon className="fab fa-facebook-messenger home-e-199" /><Text tag="span" className="home-e-35">
                        <Text tag="p">Auto Loans </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean home-e-36">
                        <Text tag="p">Get behind the wheel faster with our affordable auto loan options and streamlined application process today. </Text>
                    </Text></div>
                <div className="home-e-235"> </div>
            </div>
            <div className="home-e-42" data-cdhs="left">
                <div className="home-e-41"> <FAIcon className="fas fa-atlas home-e-200" /><Text tag="span" className="home-e-39">
                        <Text tag="p">Investing </Text>
                    </Text><Text tag="span" className="cd-paragraph-clean home-e-40">
                        <Text tag="p">Secure your financial future with our expert investment services and personalized strategies for long-term growth. </Text>
                    </Text></div>
                <div className="home-e-236"> </div>
            </div>
        </div>
    </div>
    <div className="home-e-50">
        <div className="home-e-49">
            <div className="home-e-48" data-cdhs="right"> <Text tag="span" className="home-e-46">
                    <Text tag="p">Why Choose Us? </Text>
                </Text><Text tag="span" className="home-e-47">
                    <Text tag="p">Our Promise </Text>
                </Text><Text tag="span" className="cd-paragraph-clean home-e-44">
                    <Text tag="p">We are your trusted financial partner. </Text>
                </Text>
                <div className="home-e-57">
                    <div className="home-e-56">
                        <div className="home-e-54"> <Text tag="span" className="home-e-53">
                                <Text tag="p">100</Text>
                            </Text></div><Text tag="span" className="home-e-55">
                            <Text tag="p">interest</Text>
                        </Text>
                    </div>
                    <div className="home-e-65">
                        <div className="home-e-63"> <Text tag="span" className="home-e-62">
                                <Text tag="p">2K</Text>
                            </Text></div><Text tag="span" className="home-e-64">
                            <Text tag="p">Happy Clients</Text>
                        </Text>
                    </div>
                    <div className="home-e-61">
                        <div className="home-e-59"> <Text tag="span" className="home-e-58">
                                <Text tag="p">3K</Text>
                            </Text></div><Text tag="span" className="home-e-60">
                            <Text tag="p">Followers</Text>
                        </Text>
                    </div>
                </div><Text tag="span" className="cd-paragraph-clean home-e-45">
                    <Text tag="p">Experience banking redefined with us. </Text>
                </Text><button className="home-e-90"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Open Account </Text>
                    </Link> </button>
            </div>
            <div className="home-e-52"> <Text tag="span" className="home-e-51" data-cdhs="left"> <Image src="/assets/asset-50439bd9" alt="Image" /> </Text>
                <div className="home-e-226"> </div>
            </div>
        </div>
    </div>
    <div className="home-e-69">
        <div className="home-e-68"> <Text tag="span" className="home-e-66">
                <Text tag="p">Our Approach </Text>
            </Text><Text tag="span" className="home-e-67">
                <Text tag="p">How It Works </Text>
            </Text></div>
        <div className="home-e-73">
            <div className="home-e-72" data-cdhs="right">
                <div className="home-e-70"> <FAIcon className="fas fa-funnel-dollar home-e-201" /></div><Text tag="span" className="home-e-71">
                    <Text tag="p">Sign Up </Text>
                </Text>
            </div><FAIcon className="fas fa-angle-double-right home-e-84" />
            <div className="home-e-82" data-cdhs="right">
                <div className="home-e-80"> <FAIcon className="fas fa-file-pdf home-e-202" /></div><Text tag="span" className="home-e-81">
                    <Text tag="p">Link Account </Text>
                </Text>
            </div><FAIcon className="fas fa-angle-double-right home-e-83" />
            <div className="home-e-79" data-cdhs="right">
                <div className="home-e-77"> <FAIcon className="fab fa-simplybuilt home-e-203" /></div><Text tag="span" className="home-e-78">
                    <Text tag="p">Verify Identity </Text>
                </Text>
            </div><FAIcon className="fas fa-angle-double-right home-e-31" />
            <div className="home-e-76" data-cdhs="right">
                <div className="home-e-74"> <FAIcon className="far fa-hand-point-right home-e-204" /></div><Text tag="span" className="home-e-75">
                    <Text tag="p">Enjoy Banking </Text>
                </Text>
            </div>
        </div>
    </div>
    <div className="home-e-88">
        <div className="home-e-87">
            <div className="home-e-89"> <Text tag="span" className="home-e-85">
                    <Text tag="p">Our Impact </Text>
                </Text><Text tag="span" className="home-e-86">
                    <Text tag="p">Success Stories From Our Customers </Text>
                </Text><button className="home-e-178"><Link href="contact" target="_self" className="link">
                        <Text tag="p">Open Account </Text>
                    </Link> </button></div>
        </div>
        <div className="home-e-91">
            <div className="home-e-92" data-cdhs="flip-right"> </div>
            <div className="home-e-95" data-cdhs="flip-down"> </div>
            <div className="home-e-94" data-cdhs="flip-up"> </div>
            <div className="home-e-93" data-cdhs="flip-left"> </div>
        </div>
    </div>
    <div className="home-e-99">
        <div className="home-e-142"> <Text tag="span" className="home-e-140">
                <Text tag="p">Our Team </Text>
            </Text><Text tag="span" className="home-e-141">
                <Text tag="p">Meet Our Experts </Text>
            </Text></div>
        <div className="home-e-108">
            <div className="home-e-107" data-cdhs="right">
                <div className="home-e-106"> <Text tag="span" className="home-e-100">
                        <Text tag="p">Emily</Text>
                    </Text><Text tag="span" className="home-e-105">
                        <Text tag="p">CEO </Text>
                    </Text>
                    <div className="home-e-104"> <FAIcon className="fab fa-instagram home-e-101" /><FAIcon className="fab fa-facebook-f home-e-103" /><FAIcon className="fab fa-linkedin-in home-e-102" /></div>
                </div>
            </div>
            <div className="home-e-132" data-cdhs="up">
                <div className="home-e-131"> <Text tag="span" className="home-e-125">
                        <Text tag="p">Emily White </Text>
                    </Text><Text tag="span" className="home-e-130">
                        <Text tag="p">COO </Text>
                    </Text>
                    <div className="home-e-129"> <FAIcon className="fab fa-instagram home-e-126" /><FAIcon className="fab fa-facebook-f home-e-128" /><FAIcon className="fab fa-linkedin-in home-e-127" /></div>
                </div>
            </div>
            <div className="home-e-124" data-cdhs="up">
                <div className="home-e-123"> <Text tag="span" className="home-e-117">
                        <Text tag="p">David Lee </Text>
                    </Text><Text tag="span" className="home-e-122">
                        <Text tag="p">CTO </Text>
                    </Text>
                    <div className="home-e-121"> <FAIcon className="fab fa-instagram home-e-118" /><FAIcon className="fab fa-facebook-f home-e-120" /><FAIcon className="fab fa-linkedin-in home-e-119" /></div>
                </div>
            </div>
            <div className="home-e-116" data-cdhs="left">
                <div className="home-e-115"> <Text tag="span" className="home-e-109">
                        <Text tag="p">John Smith </Text>
                    </Text><Text tag="span" className="home-e-114">
                        <Text tag="p">CTO </Text>
                    </Text>
                    <div className="home-e-113"> <FAIcon className="fab fa-instagram home-e-110" /><FAIcon className="fab fa-facebook-f home-e-112" /><FAIcon className="fab fa-linkedin-in home-e-111" /></div>
                </div>
            </div>
        </div>
    </div>
    <div className="home-e-139">
        <div className="home-e-98"> <Text tag="span" className="home-e-165">
                <Text tag="p">TESTIMONIAL</Text>
            </Text><Text tag="span" className="home-e-166">
                <Text tag="p">What Our Customers Are Saying About Us </Text>
            </Text></div>
        <div className="home-e-138">
            <div className="home-e-137" data-cdhs="right">
                <div className="home-e-192"> <FAIcon className="fa-solid fa-star home-e-205" /><FAIcon className="fa-solid fa-star home-e-209" /><FAIcon className="fa-solid fa-star home-e-208" /><FAIcon className="fa-solid fa-star home-e-207" /><FAIcon className="fa-solid fa-star-half-stroke home-e-206" /></div><Text tag="span" className="home-e-133">
                    <Text tag="p">North Georgia Bank has transformed my financial life. Their services are top-notch, and their team is always ready to assist. </Text>
                </Text>
                <div className="home-e-136">
                    <div className="home-e-143"> <Text tag="span" className="home-e-134"> <Image src="/assets/asset-23f02e8f" alt="Image" /> </Text></div>
                    <div className="home-e-135"> <Text tag="span" className="home-e-96">
                            <Text tag="p">Aleena Peter</Text>
                        </Text><Text tag="span" className="home-e-145">
                            <Text tag="p">CEO </Text>
                        </Text></div>
                </div>
            </div>
            <div className="home-e-161" data-cdhs="up">
                <div className="home-e-210"> <FAIcon className="fa-solid fa-star home-e-211" /><FAIcon className="fa-solid fa-star home-e-215" /><FAIcon className="fa-solid fa-star home-e-214" /><FAIcon className="fa-solid fa-star home-e-213" /><FAIcon className="fa-regular fa-star-half-stroke home-e-212" /></div><Text tag="span" className="home-e-171">
                    <Text tag="p">Switching to North Georgia Bank was the best decision I made. Their rates are competitive, and their service is unmatched. </Text>
                </Text>
                <div className="home-e-160">
                    <div className="home-e-159"> <Text tag="span" className="home-e-158"> <Image src="/assets/asset-279040ce" alt="Image" /> </Text></div>
                    <div className="home-e-157"> <Text tag="span" className="home-e-155">
                            <Text tag="p">Alex</Text>
                        </Text><Text tag="span" className="home-e-156">
                            <Text tag="p">COO </Text>
                        </Text></div>
                </div>
            </div>
            <div className="home-e-153" data-cdhs="left">
                <div className="home-e-216"> <FAIcon className="fa-solid fa-star home-e-217" /><FAIcon className="fa-solid fa-star home-e-221" /><FAIcon className="fa-solid fa-star home-e-220" /><FAIcon className="fa-solid fa-star home-e-219" /><FAIcon className="fa-solid fa-star-half-stroke home-e-218" /></div><Text tag="span" className="home-e-146">
                    <Text tag="p">I highly recommend North Georgia Bank. Their customer service is excellent, and their online platform is user-friendly. </Text>
                </Text>
                <div className="home-e-152">
                    <div className="home-e-151"> <Text tag="span" className="home-e-150"> <Image src="/assets/asset-5768aaef" alt="Image" /> </Text></div>
                    <div className="home-e-149"> <Text tag="span" className="home-e-147">
                            <Text tag="p">Sam </Text>
                        </Text><Text tag="span" className="home-e-148">
                            <Text tag="p">CFO </Text>
                        </Text></div>
                </div>
            </div>
        </div>
    </div>
    <div className="home-e-238">
        <div className="home-e-239">
            <div className="home-e-240">
                <div className="home-e-242">
                    <div className="home-e-241"> </div><Text tag="span" className="home-e-243">
                        <Text tag="p">FAQs </Text>
                    </Text><Text tag="span" className="home-e-244">
                        <Text tag="p">Have questions? We've got answers. Check out our frequently asked questions below to find what you need. </Text>
                    </Text>
                </div>
            </div>
            <div className="home-e-245">
                <div className="home-e-246"> <Text tag="span" className="home-e-247">
                        <Text tag="p">How do I open an account? </Text>
                    </Text><Text tag="span" className="home-e-248">
                        <Text tag="p">You can easily open an account online through our website or visit any of our branch locations to speak with a representative. </Text>
                    </Text></div>
                <div className="home-e-257"> <Text tag="span" className="home-e-255">
                        <Text tag="p">What if I forget my password? </Text>
                    </Text><Text tag="span" className="home-e-256">
                        <Text tag="p">You can reset your password through the 'Forgot Password' link on the login page. Follow the instructions to regain access. </Text>
                    </Text></div>
                <div className="home-e-254"> <Text tag="span" className="home-e-252">
                        <Text tag="p">Is online banking secure? </Text>
                    </Text><Text tag="span" className="home-e-253">
                        <Text tag="p">Yes, we use advanced encryption and security measures to protect your online banking information and transactions. </Text>
                    </Text></div>
                <div className="home-e-251"> <Text tag="span" className="home-e-249">
                        <Text tag="p">What are your interest rates? </Text>
                    </Text><Text tag="span" className="home-e-250">
                        <Text tag="p">Our interest rates vary depending on the type of account and current market conditions. Check our website for details. </Text>
                    </Text></div>
            </div>
        </div>
    </div>
    <div className="home-e-163">
        <div className="home-e-162">
            <div className="home-e-164" data-cdhs="right"> <Text tag="span" className="home-e-144">
                    <Text tag="p">Our Blog </Text>
                </Text><Text tag="span" className="home-e-97">
                    <Text tag="p">Insights For Financial Success </Text>
                </Text></div>
            <div className="home-e-180" data-cdhs="left">
                <div className="home-e-177"> <Text tag="span" className="home-e-172"> <Image src="/assets/asset-58841334" alt="Image" /> </Text>
                    <div className="home-e-176">
                        <div className="home-e-175"> <Text tag="span" className="home-e-174">
                                <Text tag="p">Financial Planning Tips </Text>
                            </Text><Text tag="span" className="home-e-173">
                                <Text tag="p">Discover the latest trends in personal finance and how to make informed decisions for your future. </Text>
                            </Text></div>
                    </div>
                </div>
                <div className="home-e-167"> <Text tag="span" className="home-e-168"> <Image src="/assets/asset-4d91ae9f" alt="Image" /> </Text>
                    <div className="home-e-169">
                        <div className="home-e-170"> <Text tag="span" className="home-e-179">
                                <Text tag="p">Investment Strategies </Text>
                            </Text><Text tag="span" className="home-e-154">
                                <Text tag="p">Explore strategies for saving, investing, and managing your money effectively in today's economy. </Text>
                            </Text></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div className="home-e-259">
        <div className="container home-e-274">
            <div className="home-e-273"> <Text tag="span" className="home-e-285"><Link href="home" target="_self" className="link">
                        <Text tag="p">North Georgia Bank </Text>
                    </Link> </Text>
                <div className="home-e-272" data-component-type="form-component-v1" data-clientid="home-e-272"> <input className="home-e-286" data-clientid="home-e-286" type="email" placeholder="Do you have any questions?" required={true} pattern="^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$" /><button className="home-e-271" data-clientid="home-e-271"><Link href="contact" target="_self" className="link">
                            <Text tag="p">Contact Us</Text>
                        </Link></button></div>
            </div>
            <div className="home-e-270">
                <div className="home-e-263">
                    <div className="home-e-262"> <Text tag="span" className="cd-paragraph-clean home-e-260">
                            <Text tag="p">Menu</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean home-e-261"><Link href="home" target="_self" className="link">
                                <Text tag="p">Home</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean home-e-278"><Link href="about" target="_self" className="link">
                                <Text tag="p">About</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean home-e-277"><Link href="service" target="_self" className="link">
                                <Text tag="p">Service</Text>
                            </Link></Text><Text tag="span" className="cd-paragraph-clean home-e-276"><Link href="contact" target="_self" className="link">
                                <Text tag="p">Contact</Text>
                            </Link></Text></div>
                </div>
                <div className="home-e-269">
                    <div className="home-e-268"> <Text tag="span" className="cd-paragraph-clean home-e-264">
                            <Text tag="p">Address</Text>
                        </Text><Text tag="span" className="cd-paragraph-clean home-e-267"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">555-123-4567 </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean home-e-266"><Link href="mailto:example@email.com" target="_self" className="link">
                                <Text tag="p">support@northgeorgiabank.com </Text>
                            </Link> </Text><Text tag="span" className="cd-paragraph-clean home-e-265"><Link href="tel:0000000000" target="_self" className="link">
                                <Text tag="p">123 Main Street, Atlanta, GA 30303 </Text>
                            </Link> </Text></div>
                </div>
            </div>
        </div>
        <div className="home-e-275"> </div>
        <div className="home-e-284">
            <div className="home-e-279"><Link href="https://www.facebook.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M19.254 2C15.312 2 13 4.082 13 8.826V13H8v5h5v12h5V18h4l1-5h-5V9.672C18 7.885 18.583 7 20.26 7H23V2.205C22.526 2.141 21.145 2 19.254 2"></path>
                    </svg></Link></div>
            <div className="home-e-283"><Link href="https://twitter.com/i/flow/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M28 8.559a9.813 9.813 0 0 1-2.828.773a4.94 4.94 0 0 0 2.164-2.723a9.92 9.92 0 0 1-3.125 1.196a4.924 4.924 0 0 0-8.52 3.367c0 .387.043.762.13 1.121A13.957 13.957 0 0 1 5.67 7.148a4.885 4.885 0 0 0-.667 2.477c0 1.707.867 3.215 2.191 4.098a4.895 4.895 0 0 1-2.23-.618v.063a4.922 4.922 0 0 0 3.95 4.828a4.902 4.902 0 0 1-2.224.086a4.932 4.932 0 0 0 4.598 3.422A9.875 9.875 0 0 1 4 23.539a13.924 13.924 0 0 0 7.547 2.215c9.058 0 14.012-7.504 14.012-14.012c0-.21-.008-.426-.016-.637A10.085 10.085 0 0 0 28 8.56z"></path>
                    </svg></Link></div>
            <div className="home-e-282"><Link href="https://www.linkedin.com/login" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M8.643 4A2.641 2.641 0 0 0 6 6.64C6 8.1 7.183 9.31 8.64 9.31c1.459 0 2.643-1.21 2.643-2.668A2.64 2.64 0 0 0 8.643 4m12.892 7c-2.219 0-3.488 1.16-4.098 2.314h-.064v-2.003H13V26h4.557v-7.271c0-1.916.144-3.768 2.515-3.768c2.337 0 2.371 2.185 2.371 3.889V26H27v-8.068C27 13.984 26.151 11 21.535 11m-15.172.31V26h4.56V11.31z"></path>
                    </svg></Link></div>
            <div className="home-e-281"><Link href="https://www.instagram.com/accounts/login/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M11.469 5C7.918 5 5 7.914 5 11.469v9.062C5 24.082 7.914 27 11.469 27h9.062C24.082 27 27 24.086 27 20.531V11.47C27 7.918 24.086 5 20.531 5zm0 2h9.062A4.463 4.463 0 0 1 25 11.469v9.062A4.463 4.463 0 0 1 20.531 25H11.47A4.463 4.463 0 0 1 7 20.531V11.47A4.463 4.463 0 0 1 11.469 7m10.437 2.188a.902.902 0 0 0-.906.906c0 .504.402.906.906.906a.902.902 0 0 0 .907-.906a.902.902 0 0 0-.907-.906M16 10c-3.3 0-6 2.7-6 6s2.7 6 6 6s6-2.7 6-6s-2.7-6-6-6m0 2c2.223 0 4 1.777 4 4s-1.777 4-4 4s-4-1.777-4-4s1.777-4 4-4"></path>
                    </svg></Link></div>
            <div className="home-e-280"><Link href="https://www.youtube.com/" target="_blank" className="link"><svg width="auto" height="auto" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                        <path fill="#ffffff" d="M16 6c-3.766 0-7.094.39-9.125.688c-1.68.246-3.035 1.511-3.344 3.187C3.27 11.301 3 13.387 3 16s.27 4.7.531 6.125c.309 1.676 1.664 2.945 3.344 3.188c2.04.296 5.379.687 9.125.687c3.746 0 7.086-.39 9.125-.688c1.68-.242 3.035-1.511 3.344-3.187c.261-1.43.531-3.52.531-6.125s-.266-4.695-.531-6.125c-.309-1.676-1.664-2.941-3.344-3.188C23.094 6.391 19.765 6 16 6m0 2c3.633 0 6.879.371 8.844.656A1.966 1.966 0 0 1 26.5 10.25c.242 1.32.5 3.277.5 5.75c0 2.469-.258 4.43-.5 5.75a1.957 1.957 0 0 1-1.656 1.594C22.87 23.629 19.609 24 16 24c-3.61 0-6.875-.371-8.844-.656A1.962 1.962 0 0 1 5.5 21.75C5.258 20.43 5 18.477 5 16c0-2.48.258-4.43.5-5.75a1.962 1.962 0 0 1 1.656-1.594C9.117 8.371 12.367 8 16 8m-3 2.281V21.72l1.5-.844l7-4L23 16l-1.5-.875l-7-4zm2 3.438L18.969 16L15 18.281z"></path>
                    </svg></Link></div>
        </div>
    </div>
    
    
    
    





    </div>
  )
}

export default Home