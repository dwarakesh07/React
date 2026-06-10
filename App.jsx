import "./App.css";
import { ReactCourseCard,ViteCourseCard,JsCourseCard,HtmlCourseCard,CssCourseCard} from "./CourseCard";

function App() {
  return (
    <div className="container">
      <ReactCourseCard />
      <ViteCourseCard />
      <JsCourseCard/>
      <HtmlCourseCard/>
      <CssCourseCard/>
    </div>
  );
}
export default App;