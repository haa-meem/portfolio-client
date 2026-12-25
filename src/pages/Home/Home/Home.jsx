import AboutMe from "../AboutMe/AboutMe";
import Banner from "../Banner/Banner";
import BeyondCode from "../BeyondCode/BeyondCode";
import Blog from "../Blog/Blog";
import ContactMe from "../ContactMe/ContactMe";
import Education from "../Education/Education";
import MySkills from "../MySkills/MySkills";
import Projects from "../Projects/Projects";
import VideoResume from "../VideoResume/VideoResume";

const Home = () => {
    return (
        <div className="bg-base-200">
            <Banner></Banner>
            <AboutMe></AboutMe>
            <VideoResume></VideoResume>
            <Projects></Projects>
            <MySkills></MySkills>
            <Education></Education>
            <BeyondCode></BeyondCode>
            <Blog></Blog>
            <ContactMe></ContactMe>
        </div>
    );
};

export default Home;