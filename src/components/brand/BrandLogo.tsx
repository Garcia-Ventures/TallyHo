import { Platform } from 'react-native';
import Svg, { G, Path } from 'react-native-svg';

import { PALETTE } from '../../constants/colors';
import { useTallyHoTheme } from '../../hooks/useTallyHoTheme';

type InkProps = { ink: string };

// The scorepad is open to the underlying surface. The pencil keeps its graphite outline.
export function BrandMark({ ink }: InkProps) {
  return (
    <G>
      <Path
        fill={ink}
        d="M155 98V77Q155 53 179 53H355Q379 53 379 77V339Q379 363 355 363H179Q155 363 155 339V319H174V336Q174 345 183 345H351Q360 345 360 336V101H175V295H155Z"
      />
      <Path
        fill="none"
        stroke={ink}
        strokeWidth={8}
        strokeLinecap="round"
        d="M289 116V330M193 162H345M215 222H345M290 281H345M272 296Q192 309 113 305"
      />
      <Path
        fill={PALETTE.ink.stamp}
        d="M322 169L330 184L348 187L335 200L338 218L322 210L305 218L308 200L295 187L313 184Z"
      />
      <G stroke={PALETTE.ink.primary} strokeLinejoin="round" strokeLinecap="round">
        <Path fill="#F3CD99" strokeWidth={10} d="M61 116Q44 99 61 82L89 55Q106 40 122 57L251 209L275 296L193 260Z" />
        <Path
          fill={PALETTE.chip.terracotta}
          strokeWidth={8}
          d="M61 116Q44 99 61 82L89 55Q106 40 122 57L144 81L82 139Z"
        />
        <Path
          fill={PALETTE.chip.mustard}
          strokeWidth={8}
          d="M81 139L143 80L251 209Q225 201 231 226Q209 222 211 244Q189 236 193 260Z"
        />
        <Path stroke="#FFE2A0" strokeWidth={12} d="M147 116L221 201" />
        <Path stroke="#BD692D" strokeWidth={10} d="M113 146L186 227" />
        <Path fill="#F5D48C" strokeWidth={8} d="M79 138L143 78L165 104L102 164Z" />
        <Path strokeWidth={6} d="M91 151L154 92" />
        <Path fill={PALETTE.ink.primary} d="M238 280L265 255L275 296Z" />
      </G>
    </G>
  );
}

// Letter outlines preserve the slab serifs without requiring a runtime font.
export function BrandWordmark({ ink }: InkProps) {
  return (
    <G>
      <Path
        fill={PALETTE.chip.mustard}
        d="M463 171Q464 150 480 150H493V162H477V171ZM539 152Q565 149 568 170H554L539 161ZM534 271H561V297H550V282H534ZM1001 171H1014L957 308Q943 347 910 351Q934 337 944 309ZM1100 154H1108V184H1100ZM1100 224H1108V262H1100Z"
      />
      <Path
        fill={PALETTE.chip.terracotta}
        d="M585 123H597V170H585ZM676 226H688V263H676ZM751 111H763V260H751ZM839 111H851V260H839ZM911 178H924L942 220L935 237ZM1178 123H1190V152H1178ZM1178 268H1190V298H1178ZM1298 182C1342 191 1342 276 1298 287C1322 265 1322 204 1298 182Z"
      />
      <G fill={ink} fillRule="evenodd">
        {/* T */}
        <Path d="M435 123H581V169H564Q561 145 545 145H528V265L546 270V297H470V270L489 265V145H471Q455 145 452 169H435Z" />
        {/* a */}
        <Path d="M593 187Q610 171 636 171Q670 171 670 208V264Q670 276 685 273V293Q654 308 639 287C611 312 571 300 571 265Q571 224 636 223V211Q636 185 612 195L607 212H593ZM636 242Q606 242 606 261Q606 285 636 267Z" />
        {/* ll */}
        <Path d="M698 115L745 109V265L761 270V297H696V270L710 265V143L698 139ZM786 115L833 109V265L849 270V297H784V270L798 265V143L786 139Z" />
        {/* y */}
        <Path d="M857 174H916V196L905 200L932 264L956 200L944 196V174H996V196L984 201L945 301Q922 367 864 347V318Q906 330 912 299L867 201L857 196Z" />
        {/* H */}
        <Path d="M1020 123H1091V149L1076 153V191H1113V153L1099 149V123H1171V149L1153 153V267L1171 271V297H1099V271L1113 267V217H1076V267L1091 271V297H1020V271L1036 267V153L1020 149Z" />
        {/* o */}
        <Path d="M1250 170C1330 170 1330 301 1250 301C1170 301 1170 170 1250 170ZM1250 193C1219 193 1219 278 1250 278C1281 278 1281 193 1250 193Z" />
      </G>
    </G>
  );
}

export function BrandLogo({ width = 140, height = 40 }: { width?: number; height?: number }) {
  const { ink } = useTallyHoTheme();
  const accessibility =
    Platform.OS === 'web'
      ? { role: 'img' as const, 'aria-label': 'TallyHo Logo' }
      : { accessible: true, accessibilityRole: 'image' as const, accessibilityLabel: 'TallyHo Logo' };
  return (
    <Svg width={width} height={height} viewBox="0 0 1376 405" {...accessibility}>
      <BrandMark ink={ink} />
      <BrandWordmark ink={ink} />
    </Svg>
  );
}
