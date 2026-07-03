import React from "react";
import { Link } from "react-scroll";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";
const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="banner">
          <div className="top">
            <h1 className="heading">ABOUT US</h1>
            <p>The only thing we're serious about is food</p>
          </div>
          <p className="mid">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Commodi
            reiciendis ut magni. Quod blanditiis ea ducimus qui fugiat veritatis
            nisi non quo. Molestiae enim quibusdam expedita in repellendus
            perspiciatis id, ex est quo autem quos voluptas eius recusandae nam
            dignissimos totam iste praesentium? Repellat voluptates numquam vel
            ullam! Aliquid, autem?
          </p>
          <Link
            to="menu"
            spy={true}
            smooth={true}
            duration={500}
          >
            Explore Menu{" "}
            <span>
              <HiOutlineArrowNarrowRight />
            </span>
          </Link>
        </div>
        <div className="banner">
          <img src="/about.png" alt="about" />
        </div>
      </div>
    </section>
  );
};

export default About;
