import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Cloud Computing Learning Hub</h1>
        <p>Your one-stop resource for starting your cloud journey with AWS and Google Cloud.</p>
      </header>
      <main>
        <section className="intro-section">
          <h2>What is Cloud Computing?</h2>
          <p>Cloud computing is the on-demand delivery of IT resources over the Internet with pay-as-you-go pricing. Instead of buying, owning, and maintaining physical data centers and servers, you can access technology services, such as computing power, storage, and databases, on an as-needed basis from a cloud provider like Amazon Web Services (AWS), Google Cloud, and Microsoft Azure.</p>
        </section>

        <section className="intro-section">
          <h2>Cloud Service Models</h2>
          <div className="service-models">
            <div className="service-model">
              <h3>Infrastructure as a Service (IaaS)</h3>
              <p>IaaS provides the basic building blocks for cloud IT. It gives you access to networking features, computers (virtual or on dedicated hardware), and data storage space. IaaS gives you the highest level of flexibility and management control over your IT resources.</p>
            </div>
            <div className="service-model">
              <h3>Platform as a Service (PaaS)</h3>
              <p>PaaS removes the need for you to manage underlying infrastructure (usually hardware and operating systems) and allows you to focus on the deployment and management of your applications. This helps you be more efficient as you don't need to worry about resource procurement, capacity planning, software maintenance, patching, or any of the other undifferentiated heavy lifting involved in running your application.</p>
            </div>
            <div className="service-model">
              <h3>Software as a Service (SaaS)</h3>
              <p>SaaS provides you with a completed product that is run and managed by the service provider. In most cases, people referring to SaaS are referring to end-user applications. With a SaaS offering, you do not have to think about how the service is maintained or how the underlying infrastructure is managed; you only need to think about how you will use that particular piece of software.</p>
            </div>
          </div>
        </section>

        <section className="intro-section">
          <h2>Cloud Deployment Models</h2>
          <div className="deployment-models">
            <div className="deployment-model">
              <h3>Public Cloud</h3>
              <p>The public cloud is a model where a third-party provider makes computing resources available to the public over the internet. Public cloud services may be free or offered on a pay-per-usage model.</p>
            </div>
            <div className="deployment-model">
              <h3>Private Cloud</h3>
              <p>A private cloud is a cloud computing environment that is dedicated to a single organization. It can be physically located at the organization’s on-site data center, or it can be hosted by a third-party service provider.</p>
            </div>
            <div className="deployment-model">
              <h3>Hybrid Cloud</h3>
              <p>A hybrid cloud is a computing environment that combines a public cloud and a private cloud by allowing data and applications to be shared between them. A hybrid cloud gives businesses greater flexibility and more data deployment options.</p>
            </div>
          </div>
        </section>

        <section className="intro-section">
          <h2>Benefits of Cloud Computing</h2>
          <ul>
            <li><strong>Cost:</strong> Cloud computing eliminates the capital expense of buying hardware and software and setting up and running on-site datacenters.</li>
            <li><strong>Scalability:</strong> With cloud computing, you can scale your resources up or down to instantly meet your business demands.</li>
            <li><strong>Performance:</strong> The biggest cloud computing services run on a worldwide network of secure datacenters, which are regularly upgraded to the latest generation of fast and efficient computing hardware.</li>
            <li><strong>Security:</strong> Many cloud providers offer a broad set of policies, technologies, and controls that strengthen your security posture overall, helping protect your data, apps, and infrastructure from potential threats.</li>
            <li><strong>Speed:</strong> Most cloud computing services are provided self service and on demand, so even vast amounts of computing resources can be provisioned in minutes.</li>
            <li><strong>Productivity:</strong> On-site datacenters typically require a lot of racking and stacking, hardware setup, software patching, and other time-consuming IT management chores. Cloud computing removes the need for many of these tasks.</li>
            <li><strong>Reliability:</strong> Cloud computing makes data backup, disaster recovery, and business continuity easier and less expensive because data can be mirrored at multiple redundant sites on the cloud provider’s network.</li>
          </ul>
        </section>

        <section className="cloud-provider">
          <h2>Amazon Web Services (AWS)</h2>
          <div className="roadmap">
            <h3>Learning Roadmap</h3>
            <p><strong>Phase 1: Foundational Concepts (1-2 Weeks)</strong></p>
            <ul>
              <li>Understand Cloud Computing Models (IaaS, PaaS, SaaS).</li>
              <li>Learn about AWS Global Infrastructure (Regions, Availability Zones).</li>
              <li>Explore the AWS Free Tier.</li>
            </ul>
            <p><strong>Phase 2: Core AWS Services (3-6 Weeks)</strong></p>
            <ul>
              <li>Identity & Access Management (IAM).</li>
              <li>Compute Services (EC2, Lambda).</li>
              <li>Storage Services (S3, EBS, EFS).</li>
              <li>Networking (VPC, Route 53, CloudFront).</li>
              <li>Databases (RDS, DynamoDB).</li>
            </ul>
            <p><strong>Phase 3: Monitoring & Automation (2-3 Weeks)</strong></p>
            <ul>
              <li>Monitoring (CloudWatch, CloudTrail).</li>
              <li>Infrastructure as Code (CloudFormation).</li>
            </ul>
            <p><strong>Recommended Starting Point:</strong> Start with the <strong>AWS Certified Cloud Practitioner</strong> certification to build a strong foundation.</p>
          </div>
          <div className="resource-links">
            <a href="https://aws.amazon.com/certification/certified-cloud-practitioner/" target="_blank" rel="noopener noreferrer">AWS Certified Cloud Practitioner</a>
            <a href="https://www.youtube.com/watch?v=SOTamWNgDKc" target="_blank" rel="noopener noreferrer">freeCodeCamp AWS Course</a>
            <a href="https://aws.amazon.com/whitepapers/" target="_blank" rel="noopener noreferrer">AWS Whitepapers</a>
            <a href="https://aws.amazon.com/free/" target="_blank" rel="noopener noreferrer">AWS Free Tier</a>
            <a href="https://aws.amazon.com/getting-started/" target="_blank" rel="noopener noreferrer">AWS Getting Started</a>
          </div>
        </section>
        <section className="cloud-provider">
          <h2>Google Cloud Platform (GCP)</h2>
          <div className="roadmap">
            <h3>Learning Roadmap</h3>
            <p><strong>Phase 1: Grasping the Fundamentals</strong></p>
            <ul>
              <li>Understand Cloud Computing Basics.</li>
              <li>Start with the <strong>Google Cloud Digital Leader</strong> certification track.</li>
            </ul>
            <p><strong>Phase 2: Core Service Exploration & Hands-On Practice</strong></p>
            <ul>
              <li>Compute Engine.</li>
              <li>Cloud Storage.</li>
              <li>BigQuery.</li>
              <li>Cloud SQL.</li>
              <li>Google Kubernetes Engine (GKE).</li>
            </ul>
            <p><strong>Phase 3: Advancing Your Skills & Pursuing Certification</strong></p>
            <ul>
              <li>Move on to the <strong>Associate Cloud Engineer</strong> certification.</li>
              <li>Explore specialized learning paths (Data Analytics, Cybersecurity).</li>
            </ul>
            <p><strong>Recommended Starting Point:</strong> Begin with the <strong>Google Cloud Digital Leader</strong> certification to understand the fundamentals.</p>
          </div>
          <div className="resource-links">
            <a href="https://cloud.google.com/certification/cloud-digital-leader" target="_blank" rel="noopener noreferrer">Google Cloud Digital Leader</a>
            <a href="https://www.coursera.org/professional-certificates/google-cloud-digital-leader-training" target="_blank" rel="noopener noreferrer">Coursera Google Cloud Digital Leader Training</a>
            <a href="https://www.udacity.com/course/google-cloud-digital-leader-training--ud301" target="_blank" rel="noopener noreferrer">Udacity Google Cloud Digital Leader Training</a>
            <a href="https://cloud.google.com/free" target="_blank" rel="noopener noreferrer">Google Cloud Free Tier</a>
            <a href="https://cloud.google.com/getting-started" target="_blank" rel="noopener noreferrer">Google Cloud Getting Started</a>
          </div>
        </section>
      </main>
      <footer className="App-footer">
        <p>Created with David's guidance</p>
      </footer>
    </div>
  );
}

export default App;