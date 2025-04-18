function loader ()
{
  console.log('Inside Loader.....');
  const loader_div = document.createElement('div');
  loader_div.setAttribute("class", "wrapper");
  loader_div.setAttribute("id", "loader");
  loader_div.innerHTML = `<svg>
        <text x="50%" y="50%" dy=".35em" text-anchor="middle">
          eSparkBiz
        </text>
      </svg>`;
  console.log(loader_div);
  document.body.appendChild(loader_div);
}

