import Hero from '../components/Hero'
import About from '../components/About'
import Education from '../components/Education'
import Services from '../components/Services'
import LangHobbies from '../components/LangHobbies'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import PageHeader from '../components/PageHeader'
import { ServicesMarquee, FeaturedStrip, SkillsTeaser, Process, CTA } from '../components/HomeBlocks'
import { ToolGroups, DesignSkills, Strengths } from '../components/SkillsPage'

export const Home = () => (<><Hero /><ServicesMarquee /><About teaser /><Services home limit={4} /><FeaturedStrip /><SkillsTeaser /><CTA /></>)
export const AboutPage = () => (<><PageHeader title="ABOUT ME" crumb="About" sub="Political Science graduate and certified graphic designer from Peshawar." /><About /><Education /><LangHobbies /><CTA /></>)
export const ServicesPage = () => (<><PageHeader title="WHAT I DO" crumb="Services" sub="The design services I offer and how a project runs from start to finish." /><Services /><Process /><CTA /></>)
export const SkillsPage = () => (<><PageHeader title="MY SKILLS" crumb="Skills" sub="Software, design skills and the working style I bring to every project." /><ToolGroups /><DesignSkills /><Strengths /><CTA /></>)
export const PortfolioPage = () => (<><PageHeader title="MY WORK" crumb="Portfolio" sub="Social media posts, carousels, logos, print, web layouts and more." /><Gallery /><CTA /></>)
export const ContactPage = () => (<Contact />)
