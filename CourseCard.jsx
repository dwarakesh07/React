import ReactImg from "./assets/react.svg";
import ViteImg from "./assets/vite.svg";
import JsImg from "./assets/js.svg.jpg";
import HtmlImg from "./assets/html.svg.png";
import CssImg from "./assets/css.svg.jpg";
import "./CourseCard.css";

function ReactCourseCard() {
  return (
    <div className="card">
      <img
        src={ReactImg} alt="React" className="course-img"
      />

      <h2>React For Beginners</h2>

      <p><strong>Instructor:</strong>Ms Buvana</p>
      <p><strong>Duration:</strong> 3 Months</p>
      <p><strong>Rating:</strong> 4.2 ⭐</p>
      <p><strong>Fee:</strong> ₹5000</p>
    </div>
  );
}
function ViteCourseCard() {
  return (
    <div className="card">
       <img
        src={ViteImg} alt="Vite" className="course-img"
      />


      <h2>Vite Development</h2>

      <p><strong>Instructor:</strong>Mrs Sugashini</p>
      <p><strong>Duration:</strong> 5 Months</p>
      <p><strong>Rating:</strong> 4.5 ⭐</p>
      <p><strong>Fee:</strong> ₹7000</p>
    </div>
  );
}
function JsCourseCard() {
  return (
    <div className="card">
       <img
        src={JsImg} alt="Js" className="course-img"
      />


      <h2>JavaScript Tutorial</h2>

      <p><strong>Instructor:</strong>Mr Varunkumar</p>
      <p><strong>Duration:</strong> 2 Months</p>
      <p><strong>Rating:</strong> 4.3 ⭐</p>
      <p><strong>Fee:</strong> ₹2000</p>
    </div>
  );
}
function HtmlCourseCard() {
  return (
    <div className="card">
       <img
        src={HtmlImg} alt="Html" className="course-img"
      />


      <h2>Html Course</h2>

      <p><strong>Instructor:</strong>Mrs Jannathul</p>
      <p><strong>Duration:</strong> 1 Months</p>
      <p><strong>Rating:</strong> 4.0 ⭐</p>
      <p><strong>Fee:</strong> ₹1000</p>
    </div>
  );
}
function CssCourseCard() {
  return (
    <div className="card">
       <img
        src={CssImg} alt="Css" className="course-img"
      />

      <h2>Css Knowledge</h2>

      <p><strong>Instructor:</strong>Ms Vijayalakshmi</p>
      <p><strong>Duration:</strong> 1.5 Months</p>
      <p><strong>Rating:</strong> 4.6 ⭐</p>
      <p><strong>Fee:</strong> ₹1500</p>
    </div>
  );
}
export {ReactCourseCard,ViteCourseCard,JsCourseCard,HtmlCourseCard,CssCourseCard};