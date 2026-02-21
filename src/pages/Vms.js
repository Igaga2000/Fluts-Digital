import React from 'react'
import Cardcomponent from '../components/Cardcomponent';
import Headers from '../components/Headers';
import Desc from '../components/Desc';
import vision from "../assets/Newassets/visionn.jpg"

function Vms() {
  return (
    <div className='vms'>
      <div className='vms_header_space'>
        <Headers label="VISION & MISSION STATEMENTS" header="Our Vision" />
      </div>

      <div className='vms_flex_element'>
        <div className='vms_desc_space'>
          <Desc 
            descnop="To become Africa's premier agency for quantum digital transformation, enabling developers and startups 
              with the tools to innovate, scale, and shape tomorrow's digital landscape." 
          />
        <Desc
          descnop="To confront development challenges head-on by delivering tailor-made web and mobile development IT 
        services and pioneering Web3 solutions. Our goal is to nurture homegrown technological excellence and 
        support startups in launching impactful digital ventures." 
        />
        </div>
        
        <img src={vision} alt='team_image'/>
      </div>


      <Headers header="WHY WE'RE THE RIGHT FIT" />

      <div className='vms_content_con'>
        <Cardcomponent 
          label="Comprehensive IT Expertise."
          desc1="From launching sleek, responsive websites to developing secure mobile applications and decentralize 
            blockchain solutions, our multidisciplinary team haas the know-how to power your project from concept 
            to live deployment and beyond."

          desc2="If you're launching an e-commerce platform or building the next Web3 innovation, Fluts Digital provides 
            a full-stack approach tailored to your goals. We also build and integrate custom payment gateways and 
            remittance platforms, which are ideal for fintech startups seeking to enable seamless online transations."
        />

        <Cardcomponent 
          label="Focus On Web3 Innovation"
          desc1="Blockchain and decentralized technologies represent the future, but proficient Web3 developers remain 
        scarce in Nigeria. Our agency specializes in smart contracts, dAPP design, NFT marketplaces, and token 
        ecosystems, empowering you to capitalize on the untapped potential of this new digital frontier."

        desc2="We've also built both centralized decentralized exchange partnerlatforms capable of converting crypto 
        to cash, like our work on Cionplug, showcasing our ability to deliver full-scale Web3 solutions for the 
        real world. If it runs on blockchain, we can build it."
        />

        <Cardcomponent 
          label="Leadership with a Vision"
          desc1="Co-founders Muhammed Musa Alugbeh and Endurance Akhimien bring dynamic fusion of strategic insight and 
        hands-on development experience."
          desc2="Our commitment to excellence shapes every aspect of our agency, from design 
        thinking to quality assurance, ensuring that each project reflects innovation and reliability. "
        />

        <Cardcomponent 
          label="Client-Centric & Collaborative"
          desc1="Your ideas guide every step of our process. We begin by listening closely to your challenges, collaboratively 
        defining success criteria, and delivering outcomes built around your unique context."
          desc2="We pride ourselves on 
        maintaining trasparent communication, agile iteration, and consistent accountability. "
        />
      </div>
        

    </div>
  )
}

export default Vms;