<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  </head>
  <body>
    <header>
      <h1>RRB Group D Vacancy 2026</h1>
      <button class="top-btn" onclick="openExam()">Start Exam</button>
      <div style="clear: both"></div>
    </header>

    <div class="container">
      <div class="card">
        <h2>Latest Update</h2>
        <p>
          The Railway Recruitment Board has released the
          <b>RRB Group D Vacancy 2026 Notice</b> on <b>12 December 2025</b>. A
          total of <b>22,000 Level-1 posts</b> have been approved across Indian
          Railways.
        </p>
      </div>

      <div class="card">
        <h2>Post-wise Vacancy Details</h2>
        <table>
          <tr>
            <th>Post</th>
            <th>Department</th>
            <th>Vacancies</th>
          </tr>
          <tr>
            <td>Track Maintainer Grade IV</td>
            <td>Engineering</td>
            <td>11,000</td>
          </tr>
          <tr>
            <td>Pointsman-B</td>
            <td>Traffic</td>
            <td>5,000</td>
          </tr>
          <tr>
            <td>Assistant (S & T)</td>
            <td>S & T</td>
            <td>1,500</td>
          </tr>
          <tr>
            <td>Assistant (C & W)</td>
            <td>Mechanical</td>
            <td>1,000</td>
          </tr>
          <tr>
            <td>Assistant (TRD)</td>
            <td>Electrical</td>
            <td>800</td>
          </tr>
          <tr>
            <td>Other Assistant Posts</td>
            <td>Multiple</td>
            <td>2,700</td>
          </tr>
          <tr>
            <th colspan="2">Total</th>
            <th>22,000</th>
          </tr>
        </table>
      </div>

      <div class="card">
        <h2>Eligibility Criteria</h2>
        <ul>
          <li>Educational Qualification: <b>10th Pass / ITI</b></li>
          <li>Age Limit: <b>18 – 36 Years</b> (Relaxation as per rules)</li>
          <li>Nationality: <b>Indian</b></li>
          <li>Medical Fitness as per RRB standards</li>
        </ul>
      </div>

      <div class="card">
        <h2>Exam Pattern (CBT)</h2>
        <table>
          <tr>
            <th>Section</th>
            <th>Questions</th>
            <th>Marks</th>
          </tr>
          <tr>
            <td>General Science</td>
            <td>25</td>
            <td>25</td>
          </tr>
          <tr>
            <td>Mathematics</td>
            <td>25</td>
            <td>25</td>
          </tr>
          <tr>
            <td>Reasoning</td>
            <td>30</td>
            <td>30</td>
          </tr>
          <tr>
            <td>GK & Current Affairs</td>
            <td>20</td>
            <td>20</td>
          </tr>
          <tr>
            <th>Total</th>
            <th>100</th>
            <th>100</th>
          </tr>
        </table>
        <p><b>Duration:</b> 90 Minutes</p>
      </div>

      <div class="card">
        <h2>Vacancy Trend</h2>
        <table>
          <tr>
            <th>Year</th>
            <th>Vacancies</th>
          </tr>
          <tr>
            <td>2025–26</td>
            <td>22,000</td>
          </tr>
          <tr>
            <td>2024</td>
            <td>32,438</td>
          </tr>
          <tr>
            <td>2019</td>
            <td>1,03,769</td>
          </tr>
          <tr>
            <td>2018</td>
            <td>62,097</td>
          </tr>
        </table>
      </div>
    </div>

    <footer>
      © 2026 Railway Recruitment Board | RRB Group D Information Portal
    </footer>

    <script>
      function openExam() {
        const code = prompt("Enter Exam Access Code");
        if (code === "Satya2385") {
          alert("Access Granted! Exam Portal Opening...");
          window.location.href = "exam.html"; // connect your exam page here
        } else {
          alert("Invalid Code! Access Denied");
        }
      }
    </script>
  </body>
</html>
