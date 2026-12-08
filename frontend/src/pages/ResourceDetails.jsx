import { useLocation, useNavigate } from "react-router-dom";

function ResourceDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const resource = location.state?.resource;


  // =========================================
  // Resource Not Found
  // =========================================

  if (!resource) {
    return (
      <div className="quiz-page">

        <div className="quiz-card">

          <h1>
            📚 Resource Not Found
          </h1>

          <p>
            Please select a resource from the Resources page.
          </p>

          <button
            className="primary-btn"
            onClick={() => navigate("/resources")}
          >
            ← Back to Resources
          </button>

        </div>

      </div>
    );
  }


  // =========================================
  // Resource-specific learning points
  // =========================================

  const getLearningPoints = () => {

    switch (resource.title) {

      case "Aptitude":

        return [
          "Understand the basic formulas and concepts.",
          "Practice calculations regularly.",
          "Learn shortcuts for frequently asked problems.",
          "Solve questions using a timer.",
          "Review every incorrect answer.",
        ];


      case "Java Programming":

        return [
          "Build a strong understanding of Java syntax.",
          "Learn object-oriented programming concepts.",
          "Practice arrays and strings.",
          "Understand Java Collections Framework.",
          "Write small programs regularly.",
        ];


      case "Data Structures & Algorithms":

        return [
          "Understand how each data structure works.",
          "Learn the time and space complexity.",
          "Practice problems from easy to difficult.",
          "Focus on problem-solving patterns.",
          "Revise common interview questions.",
        ];


      case "Web Development":

        return [
          "Learn semantic HTML structure.",
          "Understand CSS layout and responsive design.",
          "Practice JavaScript fundamentals.",
          "Learn component-based development with React.",
          "Understand how REST APIs connect frontend and backend.",
        ];


      case "Interview Preparation":

        return [
          "Prepare a clear self-introduction.",
          "Revise technical subjects from your resume.",
          "Practice commonly asked HR questions.",
          "Improve your communication skills.",
          "Do mock interviews before placements.",
        ];


      case "Placement Tips":

        return [
          "Keep your resume simple and relevant.",
          "Practice coding and aptitude every day.",
          "Take mock tests regularly.",
          "Research companies before interviews.",
          "Track your preparation progress.",
        ];


      default:

        return [
          "Understand the basic concepts.",
          "Practice regularly.",
          "Solve questions after learning each topic.",
          "Review mistakes and improve weak areas.",
          "Revise important concepts regularly.",
        ];
    }
  };


  const learningPoints =
    getLearningPoints();


  return (

    <div className="resource-details-page">

      <div className="resource-details-container">


        {/* =====================================
            BACK BUTTON
            ===================================== */}

        <button
          className="back-resource-btn"
          onClick={() =>
            navigate("/resources")
          }
        >
          ← Back to Resources
        </button>


        {/* =====================================
            RESOURCE HEADER
            ===================================== */}

        <div className="resource-details-header">

          <div className="resource-details-icon">
            {resource.icon}
          </div>


          <div>

            <h1>
              {resource.title}
            </h1>

            <p>
              {resource.description}
            </p>

          </div>

        </div>


        {/* =====================================
            TOPICS
            ===================================== */}

        <div className="resource-topics-section">

          <h2>
            📖 Topics to Learn
          </h2>


          <div className="resource-topic-grid">

            {resource.topics.map(
              (topic, index) => (

                <div
                  className="resource-topic-card"
                  key={index}
                >

                  <div className="topic-number">
                    {index + 1}
                  </div>


                  <div>

                    <h3>
                      {topic}
                    </h3>

                    <p>
                      Learn the basics and practice{" "}
                      {topic.toLowerCase()} questions.
                    </p>

                  </div>

                </div>

              )
            )}

          </div>

        </div>


        {/* =====================================
            WHAT TO LEARN
            ===================================== */}

        <div className="resource-tips">

          <h2>
            🎯 What You Should Focus On
          </h2>


          <ul>

            {learningPoints.map(
              (point, index) => (

                <li key={index}>
                  ✅ {point}
                </li>

              )
            )}

          </ul>

        </div>


        {/* =====================================
            PREPARATION TIPS
            ===================================== */}

        <div className="resource-tips">

          <h2>
            💡 Preparation Tips
          </h2>


          <ul>

            <li>
              Practice regularly to improve your skills.
            </li>

            <li>
              Start with basic concepts before moving
              to advanced topics.
            </li>

            <li>
              Solve practice questions after learning
              each topic.
            </li>

            <li>
              Track your progress and identify weak areas.
            </li>

            <li>
              Revise important concepts before interviews
              and placement tests.
            </li>

          </ul>

        </div>


        {/* =====================================
            QUICK ACTIONS
            ===================================== */}

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "30px",
          }}
        >

          <button
            className="primary-btn"
            onClick={() => {

              if (resource.title === "Aptitude") {

                navigate("/aptitude");

              } else if (
                resource.title ===
                "Java Programming"
              ) {

                navigate("/coding");

              } else {

                navigate("/dashboard");

              }

            }}
          >
            🚀 Start Practicing
          </button>


          <button
            className="secondary-btn"
            onClick={() =>
              navigate("/resources")
            }
          >
            📚 More Resources
          </button>


          <button
            className="secondary-btn"
            onClick={() =>
              navigate("/dashboard")
            }
          >
            ← Dashboard
          </button>

        </div>


      </div>

    </div>

  );
}

export default ResourceDetails;