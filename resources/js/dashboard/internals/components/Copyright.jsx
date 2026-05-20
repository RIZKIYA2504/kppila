import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';

export default function Copyright(props) {
  return (
    <Typography
      variant="body2"
      align="center"
      {...props}
      sx={[
        {
          color: 'text.secondary',
        },
        ...(Array.isArray(props.sx) ? props.sx : [props.sx]),
      ]}
    >
     {/* <Link color="inherit" href="https://sisteminformasi.fasilkom.umri.ac.id/">
        sistem informasi umri
      </Link> */}
       {'RBN © '}
      <Link color="inherit" href="https://www.linkedin.com/in/rizkiya-brilianti/">
        Rizkiyabrilinti
      </Link>
      {' '}
      {new Date().getFullYear()}
      {'.'}
    </Typography>
  );
}
