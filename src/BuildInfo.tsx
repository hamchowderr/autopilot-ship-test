type BuildInfoProps = {
  date?: string
}

function BuildInfo({ date = __BUILD_DATE__ }: BuildInfoProps) {
  return <p className="build-info">Built {date}</p>
}

export default BuildInfo
