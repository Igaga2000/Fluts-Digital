import React from 'react';
import "./Pages.css";
import Nav from '../components/Nav';
import Headers from '../components/Headers';
import Desc from '../components/Desc';
import Cardcomponent from '../components/Cardcomponent';

import { motion } from "framer-motion";

function Ourservices() {
  return (
    <motion.div 
      className='ourservices'

      initial={{opacity: 0}}
      animate={{opacity: 1}}
      exit={{opacity: 0}}
    >
      <Nav />
      
      <Headers label="OUR SERVICES" 
        header="Web Design & Development"
      />

      <p className='ourservices_desc1'>We specialize in end-to-end web development with attention to UX, performance, and brand identity, delivering 
      outstanding websites.</p>


      <div className='services_flex_cards'>
        <Cardcomponent 
          label="UX/UI Design & Prototyping:"
          desc1="We start with user-centered wireframes and high-fidelity designs, tailored for 
            your audience's journey. Every layout is tested for accessibility, clarity, and engagement."
        />

        <Cardcomponent 
          label="Responsive Front-end Development:"
          desc1="Using modern frameworks like React.js or Vue.js, we build responsive, fast-loading sites that perform seamlessly 
          across desktop and mobile."
        />

        <Cardcomponent 
          label="CMS & E-commerce Integration:"
          desc1="We integrate platforms such as Wordpress, Shopify, or headless CMS (Contentful, Strapi) to give you full control over  
          content. E-commerce functionality, payment gateways, product listings, and shopping cart flows are built with ease 
          of use and scalability in mind. "
        />

        <Cardcomponent 
          label="Custom Payment Gateway & Remittance Platform Development:"
          desc1="We develop taylored online payment systems and remittance platforms to support secure, reliable, financial 
          transactions. Whether you need a propriatary payment solution for your e-commerce site or a custom digital remittance 
          site for fintech services, we design and build systems that are fast, scalable, and regulatory-complaint."
        />

        <Cardcomponent 
          label="Performance Optimization:"
          desc1="We optimize sites for fast load times (minification, lazy-loading, responsive images) and SEO best practices, ensuring visibility and 
          user satisfaction."
        />

        <Cardcomponent 
          label="Analytics & Ongoing Support:"
          desc1="We set up Google Analytics, Search Console, and tagging for marketing campaigns."
        />

      </div>

      <div className='services_big_header'>
        <h2>Mobile <span className='blue_text'>App</span> Engineering</h2>
        <p>From concept to distribution, our mobile development services deliver polished, reliable app tailored to your audience.</p>
      </div>

      <div className=''>
        <div>
          <div className='ourservices_bullet_list_desc'>
            <h2>Native App Development</h2>
            <p>Using Swift and Kotlin, we create high-peformance IOS and Android apps with deep device integratio , offline support, and responsive UI/UX.</p>
          </div>

          <div className='ourservices_bullet_list_desc'>
            <h2>Cross Platform Solutions: </h2>
            <p>We leverage Flutter or React Native to deliver apps with one codebase that perform natively on multiple platforms, 
            reducing time-to-market and cost.</p>
          </div>

          <div className='ourservices_bullet_list_desc'>
            <h2>API & Backend Development: </h2>
            <p>From designing RESTful or GraphQL APIs to setting up scalable backends on Node.js, Django, or Firebase, we 
            integrate essential features like user authentication, real-time data sync, and notifications.</p>
          </div>

          <div className='ourservices_bullet_list_desc'>
            <h2>Quality Assurance & Testing: </h2>
            <p>Rigorious QA includes unit tests, integration testing, and usability testing on real devices to ensure reliability, 
            especially critical before App-store release.</p>
          </div>

          <div className='ourservices_bullet_list_desc'>
            <h2>Deployment & App Store Strategy: </h2>
            <p>We guide you through Play Store and App store submission, responsive updates, and in-app analytics tracking 
            for user retention insights and feature optimization.</p>
          </div>
        </div>
        


        <div>
          <div className='ourservices_bullet_list_desc2'>
            <h2>Web3 & Blockchain Innovation</h2>
            Leverage blockchain's potential with comprehensive Web3 development from secure contracts to full decentralized 
            experiences. 
          </div>

          <p>
            <b>Smart Contract Design & Development: </b>
            Using Solidity or Rust (for Ethereum, Solana, others), we architect token contracts, NFTs, or DeFi logic with 
            hardened security and precision. 
          </p>

          <p>
            <b>dApp Development (Front-end + Smart Contracts): </b>
            We build intuitive decentralized app experiences using Web3.js, Ethers.js, or frameworks like Hardhat and Truffle, 
            connecting front-end interfaces to blockchain backends. 
          </p>

          <p>
            <b>Crypto Exchange Platforms (Centralized & Decentralized): </b>
            We design and build full-featured exchange platforms that convert cryptocurrency to fiat and vice-versa. From 
            crypto wallets to liquidity integrations, we deliver real-world platforms like CoinPlug and can do the same for you.
            Whether it's a centralized system or a decentralized protocol, we cover the full stack.   
          </p>

          <p>
            <b>Tokenomics & Token Launch Strategy: </b>
            Beyond contracts, we help model token mechanisms, supply caps, staking, yield generation, and plan token launches to support 
            community adoption.   
          </p>

          <p>
            <b>NFT Platforms & Marketplaces: </b>
            From minting flows to royalty enforcement and marketplace UIs, we develop platforms that showcase collectibles, art, or utility tokens. 
          </p>

          <p>
            <b>Security Auditing & Compliance: </b>
            All code undergoes formal smart contract audits, vulnerability assessment, and review to ensure transaction integrity, gas 
            efficiency, and immunity to exploits. 
          </p>

        </div>







        <div className='ourservices_bullet_list_desc2'>
          <h2>IT Consulting & Strategy</h2>
          Our IT consulting services offer practical guidiance from planning to post-launch growth, helping you make informed, scalable decisions.
        </div>

        <p>
          <b>MVP Roadmapping & Technical Architecture: </b>
          We work with you to define feature scope, user stories, and milestone timelines. Then we design scalable architectures modular web, microservices, 
          or hybrid cloud. 
        </p>

        <p>
          <b>Tech Stack Selection: </b>
          We recommend the best tools, languages, and platforms aliged with your business goals and development capabilities, avoiding unnecessary complexity or vendor lock-in.
        </p>

        <p>
          <b>Development Team Structuring: </b>
          We assist in hiring engineers, building remote teams, or training your in-house developers, making sure talent strategy supports 
          you roadmap. 
        </p>

        <p>
          <b>DevOps, CI/CD & Cloud Infrastructure: </b>
          From continous integration pipelines to container orchestration (Docker / Kurbanetes), we configure environments in AWS, GCP, or Azure for resilient deployments and auto-scaling.  
        </p>

        <p>
          <b>Quality Assurance & Security Practice: </b>
          QA frameworks (automated and manual) and security protocols (code reviews, encryption, access controls) are embedded into every 
          phase. 
        </p>

        <p>
          <b>Ongoing Tech Support & Scale-up Services: </b>
          After launch, we remain partner, monitoring performance, applying updates, fixing bugs, and advising on growth-driven infrastructure enhancements.  
        </p>
        
      </div>
      




      <div className='ourservices_bullet_list_desc2'>
        <h2>How We Bring It All Together</h2>
        Whether you're launching a new website, saling your mobile preence, or diving into blockchain, our service conect seamlessly:
      </div>

      <p>
        <b>Discovery: </b>
        In-depth kickoff to define audience, goals, and feasibility.
      </p>

      <p>
        <b>Design & Prototyping: </b>
        Translating ideas into intuitive UI/UX.
      </p>

      <p>
        <b>Build & Validate: </b>
        We develop iteratively with testing feedback loops.
      </p>

      <p>
        <b>Launch & Support: </b>
        CI/CD deployment, monitoring, and live support.
      </p>

      <p>
        <b>Iterate & Scale: </b>
        We guide upgrades, growth, and tech evolution to match your success.
      </p>


      <h2>Let's build something extra-ordinary together</h2>
      <p>Reach out today to discuss your next web, mobile, or blockchain project tailored to your vision and delivered with excellence. </p>

    </motion.div>
  )
}

export default Ourservices;