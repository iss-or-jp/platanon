# Musubi Relay 0.2　研究結果と不確実性の交換仕様

PLATANONとCAUSALIUMで試す規格案。査読済みの統計標準ではない。[0.1の共通規則](../README.md) のSKU、原典、識別条件、検証状態、更新履歴を引き継ぐ。protocol は musubi-relay-0.2 に固定。旧版の履歴とは別に保存し、不明な標本数や分布を補完して移行しない。

[データ定義](relay.schema.json) ／ [計算計画の定義](plan.schema.json) ／ [架空例](example.json) ／ [経路計算](plan.json) ／ [階層モデル](hierarchical.json) ／ [研究用の配信データ](feed.json)

## 原論文から何を取り出すか

仮説には効果量を付けない。数値を報告する主張には effect.uncertainty が必須。欠測は項目を省略し、0や空文字を代入しない。数値は有限値に限る。JSON Schemaの型検査に加え、下記の項目間の条件も検査する。

| 項目 | 定義 |
|---|---|
| source | 表、図、補遺などの原典位置。推定値と異なる箇所なら区別する |
| n、groups | 解析対象の総数と互いに重ならない群の id・n・任意のsd。群の合計はnと一致。対応データの同一人を二重に数えない |
| sd、p_value | 結果変数の標準偏差と報告された正確なp値。閾値しか分からない場合はp値を省略する。SDをSEに代入しない |
| intervals | kind は confidence、credible、prediction。level は0と1の間、lower、upper は推定値と同じ尺度。method に算出法を記す |
| se_method | reported は原論文の正の effect.se を使用。unavailable は欠測。derive_wald は下記の条件で受信時に算出。後二者では effect.se を送らない |
| model | role は sampling（標本分布のモデル）か posterior（事後分布）。source は reported または assumed。rationale には根拠と出典を記す |
| bias | 加法バイアスの下限 lower、上限 upper と根拠 rationale。感度分析用の仮定であり、確率は付与しない |

SEの逆算には、推定値を中心とする両側正規近似の信頼区間（confidence、wald_z）がちょうど1つ必要。SE = (upper − lower) / (2 × z)、z は標準正規分布の (1 + level) / 2 分位点。丸めで対称性を確認できない場合、t区間、信用区間、予測区間からは自動換算しない。比の推定値と区間は事前に自然対数尺度にそろえる。[Cochrane Handbook 第6章](https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-06) を参照。

## 分布と演算

normal は location と正の scale（標準偏差）、student_t は同じ2項目と正の df（自由度）を持つ。tの scale は標準偏差とは異なる。empirical は等重みの draws を2個以上記録する。標本分布と事後分布を混ぜない。信頼区間を事後分布として扱わない。事後標本の収束と実効標本数は別途確認する。

計算計画の inputs には順序付きの sku と revision を指定する。訂正・撤回で失効した計画は no_number。更新後の仮定を確認してから改訂番号を変更する。計算前に主張の人手照合、対象集団、研究と標本の重複、各演算の適用条件を確認する。

| operation | 条件と出力 |
|---|---|
| pool、chain | 0.1の統合と経路試算。SEが不明なら計算しない |
| simulate | 平均差2本の経路に対するモンテカルロ法。入力の分布からそれぞれ値を取り、単位増分あたりに換算して積を求める。t分布は分散が有限のdf > 2に限る |
| sum | 同じ尺度、増分、対照、時間、推定対象の異なる加法成分。independent_samples と additive_components を明記。並行経路の重複や同一効果の二重加算に注意 |
| exp | 1つの対数リスク比を各標本で指数変換する。指数変換後の平均が存在しないt分布は除外 |
| bounds | 各推定値から仮定したバイアスを引き、2つの範囲の端点4組の積から最小・最大を返す。標本誤差は含めない。一般の因果識別問題を解くものではない |
| bayes | normal_likelihood を明記し、正規尤度を仮定できる平均差または対数リスク比を用いる。事後分布の再投入は禁止。研究が複数なら独立性とデザインの比較可能性も明示 |

simulate の covariance は入力順の2×2対称半正定値行列。両方が正規分布の場合に限り、対角は各 scale の二乗に一致させる。非対角が0以外なら independent_samples を外し joint_normal を指定する。共有標本はこの版では扱わない。共分散を指定しない場合も独立性の明示が必要。2つの係数の平均を a、b、分散を v、w、共分散を c とすれば、積の平均は ab+c、分散は a²w+b²v+2abc+vw+c²。単位と増分による係数を平均には1回、分散には二乗して掛ける。

bayes は研究別推定値 yᵢ の周辺モデルを N(μ, SEᵢ² + τ²)、μの事前分布を N(prior_mean, prior_sd²) とする。研究間標準偏差 τ は重複しない非負の候補 tau に等しい事前確率を置く。各候補についてμを積分した周辺尤度で重みを更新し、条件付き正規事後分布の混合から標本を得る。tau=[0] は共通効果モデル。候補範囲と事前分布を変えた感度分析が必要。研究数が少ないほど事前分布の影響が大きい。

乱数計算は seed（既定42）、draws（既定20000、1000〜200000）を記録。mean、sd、median、q025、q975 を出力する。sampling の分位点は仮定した分布の中央95%で、信頼区間の被覆確率は保証しない。posterior の分位点は仮定した事後分布の等裾信用区間。バイアス、モデル選択、因果識別の不確実性は別に検討する。
