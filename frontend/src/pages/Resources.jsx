
import { useNavigate } from "react-router-dom";

function Resources() {
  const navigate = useNavigate();

  const resources = [
    {
      icon: "🧠",
      title: "Aptitude",
      description:
        "Learn quantitative aptitude, logical reasoning, and verbal ability.",
      topics: [
        "Percentages",
        "Profit and Loss",
        "Time and Work",
        "Number Systems",
        "Logical Reasoning",
      ],
    },
    {
      icon: "☕",
      title: "Java Programming",
      description:
        "Improve your Java programming skills for coding rounds and interviews.",
      topics: [
        "Java Basics",
        "OOP Concepts",
        "Arrays",
        "Strings",
        "Collections",
      ],
    },
    {
      icon: "📊",
      title: "Data Structures & Algorithms",
      description:
        "Practice important DSA concepts commonly asked in coding interviews.",
      topics: [
        "Arrays",
        "Strings",
        "Stack",
        "Queue",
        "Linked List",
        "Trees",
      ],
    },
    {
      icon: "🌐",
      title: "Web Development",
      description:
        "Learn the fundamentals required to build modern web applications.",
      topics: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "REST API",
      ],
    },
    {
      icon: "💬",
      title: "Interview Preparation",
      description:
        "Prepare for technical and HR interviews with commonly asked questions.",
      topics: [
        "Self Introduction",
        "Technical Questions",
        "HR Questions",
        "Communication",
        "Resume Preparation",
      ],
    },
    {
      icon: "🎯",
      title: "Placement Tips",
      description:
        "Follow useful strategies to prepare effectively for campus placements.",
      topics: [
        "Resume Building",
        "Coding Practice",
        "Mock Interviews",
        "Time Management",
        "Company Research",
      ],
    },
  ];

  const handleExplore = (resource) => {
    navigate("/resource-details", {
      state: {
        resource,
      },
    });
  };

  return (
    <div className="resources-page">

      <div className="resources-container">

        {/* PAGE HEADER */}

        <header className="resources-header">

          <div className="resources-title-area">

            <div className="resources-title-icon">
              📚
            </div>

            <div>
              <h1>Placement Resources</h1>

              <p>
                Explore useful resources and improve your
                placement preparation step by step.
              </p>
            </div>

          </div>

          <button
            className="resources-dashboard-btn"
            onClick={() => navigate("/dashboard")}
          >
            ← Dashboard
          </button>

        </header>

        {/* RESOURCE SUMMARY */}

        <div className="resources-summary">

          <div className="resources-summary-item">
            <strong>{resources.length}</strong>
            <span>Learning Categories</span>
          </div>

          <div className="resources-summary-item">
            <strong>
              {resources.reduce(
                (total, resource) =>
                  total + resource.topics.length,
                0
              )}
            </strong>
            <span>Learning Topics</span>
          </div>

        </div>

        {/* RESOURCE CARDS */}

        <section className="resources-grid">

          {resources.map((resource, index) => (

            <article
              className="resource-card"
              key={resource.title}
            >

              <div className="resource-card-top">

                <div className="resource-icon">
                  {resource.icon}
                </div>

                <span className="resource-number">
                  0{index + 1}
                </span>

              </div>

              <h2>
                {resource.title}
              </h2>

              <p className="resource-description">
                {resource.description}
              </p>

              <div className="resource-topics-section">

                <h3>What you'll learn</h3>

                <div className="resource-topic-list">

                  {resource.topics.map((topic) => (

                    <span
                      className="resource-topic"
                      key={topic}
                    >
                      <span>✓</span>
                      {topic}
                    </span>

                  ))}

                </div>

              </div>

              <button
                className="resource-explore-btn"
                onClick={() => handleExplore(resource)}
              >
                Explore Resources
                <span>→</span>
              </button>

            </article>

          ))}

        </section>

        {/* BOTTOM NOTE */}

        <div className="resources-footer-note">
          <span>💡</span>

          <p>
            Choose a category to explore its topics and
            preparation guidance.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Resources;
